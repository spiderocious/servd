import { useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Box, Button, Flex, Grid, Row, SnapTipsCard, Spacer, Stack, Text, useToast } from '@servd/ui'
import { Camera, ImageIcon, Sparkles, Trash2, X, XCircle } from '@icons'
import { MAX_FILES, isPdf, sizeLabel, validateSourceFiles, type RejectedFile } from '../helpers/validate-source-files'
import { isBlurry } from '../helpers/blur-check'
import { PhoneSnapDialog } from '../widgets/phone-snap-dialog'
import { SnapStepper } from '../widgets/snap-stepper'
import { analysePhotos } from '../api/use-aisnap'

interface Photo {
  id: string
  /** The picked file, or null for a photo the phone already uploaded (then `remoteUrl` is set). */
  file: File | null
  remoteUrl?: string
  /** Advisory sharpness result: true = looks blurry, null/undefined = unknown or fine. */
  blurry?: boolean | null
  /** Object URL for a photo thumbnail; null for a PDF (shown as a file tile). */
  previewUrl: string | null
}

const TIPS = [
  'Lay the menu flat in good light, with no glare',
  'One page per photo, with every price in the shot',
  'Up to 10 photos or PDFs, 10 MB each (JPG, PNG, HEIC, PDF)',
  'We only read the menu. Anything else in the photo is ignored',
]

/**
 * @figma-screen Owner · Menu · AI Snap · Add photos
 * @figma-node   2300:18865
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2300-18865
 * @figma-verified 2026-12-19
 * @route /owner/menu/ai-snap  and  /owner/menu/ai-snap/photos
 *
 * Step 1 of the AI Snap flow (full-bleed, outside the shell). Owner drops or chooses photos of their
 * paper menu; "Read photos" presigns + uploads each (FLAG-14) then creates a real AI Snap job and
 * moves to the processing step. The right card is the shoot-it-well guidance.
 */
export function AiSnapPhotosScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { toast } = useToast()
  const state = (location.state as { menuName?: string; groupId?: string } | null) ?? null
  const menuName = state?.menuName ?? 'Lunch menu'
  const groupId = state?.groupId

  // Back button (note-2 #18): prefer the real previous page; only fall back to the Create-a-menu step
  // when there's no in-app history to go back to (e.g. this screen was opened directly / deep-linked).
  // React Router sets location.key to 'default' for the first entry of a fresh history stack.
  const goBack = () => {
    if (location.key !== 'default') navigate(-1)
    else navigate(ROUTES.OWNER.MENU_ADD.absPath)
  }

  const [photos, setPhotos] = useState<Photo[]>([])
  const [busy, setBusy] = useState(false)
  const [rejected, setRejected] = useState<RejectedFile[]>([])
  const [dragOver, setDragOver] = useState(false)
  const [phoneOpen, setPhoneOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function addPhotos(files: FileList | File[] | null) {
    if (!files) return
    const { accepted, rejected: bad } = validateSourceFiles(Array.from(files), MAX_FILES - photos.length)
    setRejected(bad)
    if (accepted.length === 0) return
    const next = accepted.map((file) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
      file,
      previewUrl: isPdf(file) ? null : URL.createObjectURL(file),
    }))
    setPhotos((prev) => [...prev, ...next])
    // Advisory blur check, off the click path; a tile gets its warning when the result lands.
    next.forEach((p) => {
      if (p.file) void isBlurry(p.file).then((b) => setPhotos((prev) => prev.map((x) => (x.id === p.id ? { ...x, blurry: b } : x))))
    })
  }

  /** Drag a page tile onto another to reorder (the order is the page order the AI reads). */
  const [dragId, setDragId] = useState<string | null>(null)
  function movePhoto(fromId: string, toId: string) {
    if (fromId === toId) return
    setPhotos((prev) => {
      const from = prev.findIndex((p) => p.id === fromId)
      const to = prev.findIndex((p) => p.id === toId)
      if (from < 0 || to < 0) return prev
      const next = [...prev]
      const [moved] = next.splice(from, 1)
      if (moved) next.splice(to, 0, moved)
      return next
    })
  }

  function removePhoto(id: string) {
    setPhotos((prev) => prev.filter((p) => p.id !== id))
  }

  async function readPhotos() {
    if (photos.length === 0 || busy) return
    setBusy(true)
    try {
      const job = await analysePhotos(
        photos.map((p) => p.file ?? (p.remoteUrl as string)),
        { menuGroupId: groupId, ...(state?.menuName ? { menuName: state.menuName } : {}) },
      )
      navigate(ROUTES.OWNER.MENU_AI_SNAP_PROCESSING.absPath, {
        state: { menuName, groupId, jobId: job.id, photoCount: photos.length },
      })
    } catch {
      toast('Could not read those photos. Check your connection and try again.', 'error')
      setBusy(false)
    }
  }

  return (
    <Box style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh', background: 'var(--color-panel-bg)' }}>
      {/* Top bar */}
      <Box
        as="header"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          paddingInline: 24,
          paddingBlock: 12,
          borderBottom: '1px solid var(--color-border)',
          background: 'var(--color-panel-bg)',
        }}
      >
        <Box
          as="button"
          onClick={goBack}
          aria-label="Go back"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 32,
            height: 32,
            flexShrink: 0,
            borderRadius: 8,
            color: 'var(--color-text-muted)',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </Box>
        <Text size="sm" tone="text-muted" truncate style={{ minWidth: 0, flex: 1 }}>
          {menuName} · AI Snap
        </Text>
        <Button variant="secondary" size="sm" onClick={() => navigate(ROUTES.OWNER.MENU_ADD_MANUAL.absPath, { state: { menuName } })}>
          Enter manually instead
        </Button>
        <Button size="sm" leftIcon={<Sparkles size={16} />} loading={busy} disabled={photos.length === 0} onClick={() => void readPhotos()}>
          {photos.length > 0 ? `Read ${photos.length} ${photos.length === 1 ? 'photo' : 'photos'}` : 'Read photos'}
        </Button>
      </Box>

      {/* Body */}
      <Box style={{ width: '100%', flex: 1, paddingInline: 'clamp(24px, 6vw, 96px)', paddingTop: 40, paddingBottom: 64 }}>
        <Box style={{ marginInline: 'auto', width: '100%', maxWidth: 980 }}>
          <SnapStepper current={0} />
          <Box style={{ height: 20 }} />
          <Stack gap={2}>
            <Text as="h1" size="heading" weight="medium">
              Add photos of your {menuName}
            </Text>
            <Text size="body-lg" tone="text-muted">
              Snap or upload every page. We read the dishes, prices, categories, sizes and add-ons, then you check
              them before anything goes live.
            </Text>
          </Stack>

          <Box style={{ height: 24 }} />

          <input
            ref={inputRef}
            type="file"
            accept="image/*,application/pdf"
            multiple
            hidden
            onChange={(e) => {
              addPhotos(e.target.files)
              e.target.value = ''
            }}
          />

          <Grid cols={{ base: 1, lg: 2 }} gap={6}>
            {/* Dropzone */}
            <Stack gap={4}>
              {rejected.length > 0 ? (
                <Box role="alert" radius="card" style={{ padding: 16, background: 'var(--color-negative-bg)', border: '1px solid var(--color-negative-border)', color: 'var(--color-negative)' }}>
                  <Row gap={3} align="start">
                    <XCircle size={18} />
                    <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
                      <Text weight="semibold" style={{ color: 'inherit' }}>
                        {rejected.length === 1 ? '1 file couldn’t be added' : `${rejected.length} files couldn’t be added`}
                      </Text>
                      <Text size="body-sm" style={{ color: 'inherit' }}>
                        {rejected.map((r) => r.reason).join(' ')}
                      </Text>
                      <Box as="button" onClick={() => setRejected([])} style={{ alignSelf: 'flex-start', cursor: 'pointer', fontWeight: 600, color: 'inherit', background: 'none', border: 0, padding: 0 }}>
                        Got it
                      </Box>
                    </Stack>
                  </Row>
                </Box>
              ) : null}
              <Box
                as="button"
                onClick={() => {
                  if (!busy) inputRef.current?.click()
                }}
                onDragOver={(e: React.DragEvent) => {
                  e.preventDefault()
                  setDragOver(true)
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e: React.DragEvent) => {
                  e.preventDefault()
                  setDragOver(false)
                  if (!busy) addPhotos(e.dataTransfer.files)
                }}
                radius="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  width: '100%',
                  minHeight: photos.length ? 96 : 260,
                  padding: photos.length ? 16 : 32,
                  border: '2px dashed var(--color-border-focus)',
                  background: dragOver ? 'var(--color-brand-muted)' : 'var(--color-info-bg)',
                  cursor: busy ? 'default' : 'pointer',
                }}
              >
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    background: 'var(--color-panel-bg)',
                    color: 'var(--color-brand)',
                    marginBottom: 6,
                  }}
                >
                  <ImageIcon size={26} />
                </span>
                <Text size="lg" weight="semibold">
                  {photos.length ? 'Drop more photos here, or browse' : 'Drop photos of your menu here'}
                </Text>
                <Text size="body-sm" tone="text-muted">
                  {photos.length ? 'Photos or PDFs, 10 MB each' : 'or choose files from your computer'}
                </Text>
                <Box style={{ height: 10 }} />
                <Flex wrap gap={3} align="center" justify="center">
                  <Button size="sm" leftIcon={<ImageIcon size={16} />} onClick={(e) => { e.stopPropagation(); inputRef.current?.click() }}>
                    Choose files
                  </Button>
                  <Button variant="secondary" size="sm" leftIcon={<Camera size={16} />} onClick={(e) => { e.stopPropagation(); setPhoneOpen(true) }}>
                    Snap with your phone
                  </Button>
                </Flex>
              </Box>

              {/* Pages, in order: a photo thumbnail or a PDF tile, each with its page number, delete and file caption. */}
              {photos.length ? (
                <Grid cols={3} gap={3}>
                  {photos.map((photo, i) => (
                    <Stack
                      key={photo.id}
                      gap={1}
                      draggable
                      onDragStart={() => setDragId(photo.id)}
                      onDragOver={(e: React.DragEvent) => e.preventDefault()}
                      onDrop={(e: React.DragEvent) => {
                        e.preventDefault()
                        e.stopPropagation()
                        if (dragId) movePhoto(dragId, photo.id)
                        setDragId(null)
                      }}
                      style={{ cursor: 'grab', opacity: dragId === photo.id ? 0.5 : 1 }}
                    >
                      <Box
                        style={{
                          position: 'relative',
                          aspectRatio: '3 / 4',
                          borderRadius: 12,
                          overflow: 'hidden',
                          border: photo.blurry ? '2px solid var(--color-warning)' : '1px solid var(--color-border)',
                          background: 'var(--color-badge-bg)',
                        }}
                      >
                        {photo.previewUrl ?? photo.remoteUrl ? (
                          <img src={photo.previewUrl ?? photo.remoteUrl} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <Stack gap={2} align="center" style={{ position: 'absolute', inset: 0, justifyContent: 'center', color: 'var(--color-brand)' }}>
                            <ImageIcon size={28} />
                            <Text size="xs" weight="semibold" style={{ color: 'inherit' }}>
                              PDF
                            </Text>
                          </Stack>
                        )}
                        <Box style={{ position: 'absolute', top: 8, left: 8, padding: '2px 8px', borderRadius: 999, background: 'var(--color-panel-bg)', fontSize: 12, fontWeight: 600 }}>
                          {`Page ${i + 1}`}
                        </Box>
                        <Box
                          as="button"
                          aria-label={`Remove page ${i + 1}`}
                          onClick={() => removePhoto(photo.id)}
                          style={{ position: 'absolute', top: 6, right: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, borderRadius: 8, background: 'var(--color-panel-bg)', color: 'var(--color-text)', cursor: 'pointer' }}
                        >
                          <Trash2 size={15} />
                        </Box>
                      </Box>
                      {photo.blurry ? (
                        <Stack>
                          <Text size="xs" weight="semibold" style={{ color: 'var(--color-warning)' }}>
                            Looks blurry
                          </Text>
                          <Text size="xs" tone="text-muted">
                            Prices may be misread.{' '}
                            <Box
                              as="button"
                              onClick={() => {
                                removePhoto(photo.id)
                                inputRef.current?.click()
                              }}
                              style={{ cursor: 'pointer', color: 'var(--color-brand)', background: 'none', border: 0, padding: 0, fontSize: 'inherit', fontWeight: 600 }}
                            >
                              Retake
                            </Box>
                          </Text>
                        </Stack>
                      ) : null}
                      <Text size="xs" tone="text-muted" truncate>
                        {photo.file ? `${photo.file.name} · ${sizeLabel(photo.file.size)}` : 'Taken on your phone'}
                      </Text>
                    </Stack>
                  ))}
                </Grid>
              ) : null}

              <Text size="body-sm" tone="text-muted">
                Your photos are only used to build this menu. Guests never see them.
              </Text>
            </Stack>

            {/* For best results */}
            <Box style={{ alignSelf: 'start' }}>
              <SnapTipsCard tips={TIPS} />
            </Box>
          </Grid>

          <Spacer />
        </Box>
      </Box>
      <PhoneSnapDialog
        open={phoneOpen}
        onClose={() => setPhoneOpen(false)}
        onDone={(urls) => {
          const have = new Set(photos.map((p) => p.remoteUrl).filter(Boolean))
          const fresh = urls.filter((u) => !have.has(u)).slice(0, MAX_FILES - photos.length)
          setPhotos((prev) => [...prev, ...fresh.map((u) => ({ id: `phone-${u}`, file: null, remoteUrl: u, previewUrl: null }))])
          setPhoneOpen(false)
        }}
      />
    </Box>
  )
}
