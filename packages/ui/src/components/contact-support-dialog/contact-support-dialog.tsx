import { useRef, useState } from 'react'
import { cn } from '@servd/core'
import { Check, ImageIcon, Info, X } from '@icons'
import { Button } from '../../primitives/button'
import { Input } from '../../primitives/input'
import { Select } from '../../primitives/select'
import { Textarea } from '../../primitives/textarea'
import { Text } from '../../primitives/text'
import { useIsMobile } from '../../primitives/layout/responsive'
import { Drawer } from '../drawer'
import { FormField } from '../form-field'
import { Modal } from '../modal'

export interface SupportTopic {
  value: string
  label: string
}

export interface ContactSupportValues {
  name: string
  contact: string
  topic: string
  message: string
  /** Uploaded screenshot URLs (only when `onUpload` is supplied). */
  attachments: string[]
}

export interface ContactSupportDialogProps {
  open: boolean
  onClose: () => void
  /** Sends the request; resolves with the reference to show. Throw an `Error` (its message is shown) to fail. */
  onSubmit: (values: ContactSupportValues) => Promise<{ ref: string; id?: string }>
  /** Uploads one screenshot and resolves with its URL. Omit when the sender is signed out → no attachments. */
  onUpload?: (file: File) => Promise<string>
  /** Prefill (signed-in senders). */
  defaultName?: string
  defaultContact?: string
  /** The auto-attached details line, e.g. "Error 404 · getservd.io/menu/x · Chrome on Android · 7:52 PM". */
  contextLine?: string
  topics?: ReadonlyArray<SupportTopic>
  /** Signed-in senders get replies inside Help & support (and by email): the confirmation says so, and a
   * "View conversation" button appears when the request returned a ticket id. */
  repliesInApp?: boolean
  /** Called with the ticket id when the sender picks "View conversation" after sending. */
  onViewConversation?: (ticketId: string) => void
}

export const DEFAULT_SUPPORT_TOPICS: ReadonlyArray<SupportTopic> = [
  { value: 'page_wont_load', label: 'A page won’t load' },
  { value: 'payment_problem', label: 'A payment problem' },
  { value: 'order_problem', label: 'An order problem' },
  { value: 'account_access', label: 'I can’t sign in' },
  { value: 'billing', label: 'Billing or my plan' },
  { value: 'something_else', label: 'Something else' },
]

const MAX_FILES = 3
const MAX_BYTES = 10 * 1024 * 1024

interface Attachment {
  id: string
  name: string
  size: number
  preview: string
  status: 'uploading' | 'done' | 'error'
  url?: string
}

/** "Chrome on Android" / "Safari on iOS" / "Chrome on Mac" — a short, readable browser + platform. */
export function describeBrowser(): string {
  const ua = navigator.userAgent
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser'
  const os = /Android/.test(ua) ? 'Android' : /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Mac OS X/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : ''
  return os ? `${browser} on ${os}` : browser
}

const mb = (n: number) => `${(n / (1024 * 1024)).toFixed(1)} MB`
const looksLikePhone = (s: string) => /^[+\d][\d\s()-]{6,}$/.test(s.trim())

/**
 * ContactSupportDialog — "Contact support" (Figma 6122:19193 / 6122:19276): your name, email or phone,
 * what it's about, what happened, up to 3 screenshots, the auto-attached error details, then a
 * "Message sent" state with a reference. Presentational: the app supplies `onSubmit` / `onUpload`, so it
 * works from anywhere — even inside an ErrorBoundary fallback. A centred dialog from `md` up, a bottom
 * sheet on phone.
 */
export function ContactSupportDialog({
  open,
  onClose,
  onSubmit,
  onUpload,
  defaultName = '',
  defaultContact = '',
  contextLine,
  topics = DEFAULT_SUPPORT_TOPICS,
  repliesInApp = false,
  onViewConversation,
}: Readonly<ContactSupportDialogProps>) {
  const isMobile = useIsMobile()
  const fileRef = useRef<HTMLInputElement>(null)
  const [name, setName] = useState(defaultName)
  const [contact, setContact] = useState(defaultContact)
  const [topic, setTopic] = useState(topics[0]?.value ?? '')
  const [message, setMessage] = useState('')
  const [files, setFiles] = useState<Attachment[]>([])
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | undefined>()
  const [sent, setSent] = useState<{ ref: string; id?: string; name: string; contact: string; withShot: boolean } | null>(null)

  const uploading = files.some((f) => f.status === 'uploading')
  const valid = name.trim() !== '' && contact.trim().length >= 3 && message.trim().length >= 10 && !uploading

  function close() {
    onClose()
    // Reset after the close so a re-open starts clean (a sent request must not re-show).
    setTimeout(() => {
      setSent(null)
      setMessage('')
      setFiles([])
      setError(undefined)
    }, 0)
  }

  async function addFiles(list: FileList | null) {
    if (!list || !onUpload) return
    const room = MAX_FILES - files.length
    const picked = Array.from(list).slice(0, room)
    for (const file of picked) {
      const id = `${file.name}-${file.size}-${Date.now()}`
      if (!/^image\/(png|jpe?g)$/.test(file.type) || file.size > MAX_BYTES) {
        setError('Screenshots must be PNG or JPG, up to 10 MB.')
        continue
      }
      setError(undefined)
      setFiles((f) => [...f, { id, name: file.name, size: file.size, preview: URL.createObjectURL(file), status: 'uploading' }])
      try {
        const url = await onUpload(file)
        setFiles((f) => f.map((x) => (x.id === id ? { ...x, status: 'done', url } : x)))
      } catch {
        setFiles((f) => f.map((x) => (x.id === id ? { ...x, status: 'error' } : x)))
      }
    }
    if (fileRef.current) fileRef.current.value = ''
  }

  async function submit() {
    setSending(true)
    setError(undefined)
    try {
      const attachments = files.filter((f) => f.status === 'done' && f.url).map((f) => f.url as string)
      const res = await onSubmit({ name: name.trim(), contact: contact.trim(), topic, message: message.trim(), attachments })
      setSent({ ref: res.ref, ...(res.id ? { id: res.id } : {}), name: name.trim(), contact: contact.trim(), withShot: attachments.length > 0 })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'We couldn’t send that. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const header = (
    <div className="flex items-start gap-3">
      <div className="min-w-0 flex-1">
        <h2 className="text-[20px] leading-[26px] font-semibold text-text">Contact support</h2>
        <p className="text-[14px] leading-5 text-text-muted">Tell us what happened and we’ll get back to you.</p>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-text hover:bg-page"
      >
        <X size={20} />
      </button>
    </div>
  )

  const body = sent ? (
    <div className="flex flex-col items-center text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1b7a3a] text-white" aria-hidden="true">
        <Check size={28} />
      </span>
      <h2 className="mt-4 text-[22px] leading-7 font-semibold text-text">Message sent</h2>
      <p className="mt-2 text-[15px] leading-[22px] text-text-muted">
        {`Thanks, ${sent.name.split(/\s+/)[0] ?? sent.name}. We’ve got your message${sent.withShot ? ' and screenshot' : ''}, and we’ll reply ${
          repliesInApp
            ? looksLikePhone(sent.contact)
              ? 'here in Help & support'
              : `here in Help & support and by email to ${sent.contact}`
            : looksLikePhone(sent.contact)
              ? `on ${sent.contact}`
              : `to ${sent.contact}`
        } as soon as we can.`}
      </p>
      <span className="mt-4 rounded-pill bg-page px-4 py-2 text-[13px] leading-[18px] font-medium text-text">{`Reference: ${sent.ref}`}</span>
      {sent.id && onViewConversation ? (
        <Button
          className="mt-6"
          variant="secondary"
          size="lg"
          fullWidth
          onClick={() => {
            const id = sent.id
            close()
            if (id) onViewConversation(id)
          }}
        >
          View conversation
        </Button>
      ) : null}
      <Button className={sent.id && onViewConversation ? 'mt-3' : 'mt-6'} variant="primary" size="lg" fullWidth onClick={close}>
        Done
      </Button>
    </div>
  ) : (
    <div className="flex flex-col gap-[18px]">
      {header}
      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 sm:gap-3">
        <FormField label="Your name" htmlFor="cs-name">
          <Input id="cs-name" className="h-11 rounded-[12px]" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </FormField>
        <FormField label="Email or phone" htmlFor="cs-contact">
          <Input id="cs-contact" className="h-11 rounded-[12px]" value={contact} onChange={(e) => setContact(e.target.value)} autoComplete="email" />
        </FormField>
      </div>
      <FormField label="What’s it about?" htmlFor="cs-topic">
        <Select id="cs-topic" className="h-11 rounded-[12px]" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
      </FormField>
      <FormField label="What happened?" htmlFor="cs-message" hint="Tell us what you were trying to do and what you saw.">
        <Textarea id="cs-message" className="min-h-[104px] rounded-[12px]" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
      </FormField>

      {onUpload ? (
        <div className="flex flex-col gap-2">
          <p className="text-[14px] leading-5 font-medium text-text">
            Attachments <span className="font-normal text-text-muted">(optional)</span>
          </p>
          {files.length < MAX_FILES ? (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex cursor-pointer items-center gap-3 rounded-[12px] border border-dashed border-border bg-page p-3 text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-brand-muted text-brand">
                <ImageIcon size={20} />
              </span>
              <span className="flex flex-col">
                <span className="text-[14px] leading-5 font-medium text-brand">Add a screenshot or photo</span>
                <span className="text-[12px] leading-4 text-text-muted">PNG or JPG, up to 10 MB · up to 3 files</span>
              </span>
            </button>
          ) : null}
          <input ref={fileRef} type="file" accept="image/png,image/jpeg" multiple hidden onChange={(e) => void addFiles(e.target.files)} />
          {files.map((f) => (
            <div key={f.id} className="flex items-center gap-3 rounded-[12px] border border-border bg-panel p-2">
              <img src={f.preview} alt="" className="h-10 w-12 rounded-[8px] bg-page object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] leading-5 font-medium text-text">{f.name}</p>
                <p className={cn('text-[12px] leading-4', f.status === 'error' ? 'text-text-danger' : 'text-text-muted')}>
                  {`${mb(f.size)} · ${f.status === 'uploading' ? 'Uploading…' : f.status === 'error' ? 'Upload failed' : 'Uploaded'}`}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Remove ${f.name}`}
                onClick={() => setFiles((all) => all.filter((x) => x.id !== f.id))}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-text hover:bg-page"
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      ) : null}

      {contextLine ? (
        <div className="flex items-start gap-2 rounded-[10px] bg-page px-3 py-3 text-[12px] leading-4 text-text-muted">
          <Info size={16} className="mt-px shrink-0" />
          <span>{`We’ll attach the error details for you: ${contextLine}`}</span>
        </div>
      ) : null}

      {error ? (
        <Text size="body-sm" tone="text-danger" role="alert">
          {error}
        </Text>
      ) : null}

      <div className="flex items-start justify-end gap-2.5">
        <Button variant="secondary" size="lg" className="h-[46px] px-[23px]" onClick={close}>
          Cancel
        </Button>
        <Button variant="primary" size="lg" onClick={() => void submit()} disabled={!valid} loading={sending}>
          Send message
        </Button>
      </div>
    </div>
  )

  if (isMobile) {
    return (
      <Drawer open={open} onClose={close} direction="bottom" bare>
        {body}
      </Drawer>
    )
  }
  return (
    <Modal open={open} onClose={close} bare width={sent ? 420 : 560}>
      <div className="p-1">{body}</div>
    </Modal>
  )
}
