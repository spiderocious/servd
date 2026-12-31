import { cn } from '@servd/core'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowUp, Trash2 } from '@icons'
import { initialsOf } from '../avatar/avatar'

/** One labelled row in the info list: an icon, a muted label and a right-aligned value. */
export interface CustomerProfileInfo {
  /** A 16px `@icons` element. */
  icon: ReactNode
  label: string
  value: string
  /** Renders the value in brand blue (used for the phone number). */
  valueBrand?: boolean
}

/** One entry in the staff-notes thread. */
export interface CustomerProfileStaffNote {
  id: string
  author: string
  /** Pre-formatted timestamp, e.g. "Today, 8:02 PM". */
  when: string
  body: string
}

export interface CustomerProfileProps {
  /** Guest display name (falls back to the phone when unnamed). */
  name: string
  /** Delete icon-button handler. */
  onDelete: () => void
  /** "Copy number" handler. */
  onCopyNumber: () => void
  /** The labelled info rows (Phone / First visit / Last order / Usual table / Shared at). */
  info: CustomerProfileInfo[]
  /** The aggregated "Notes for the kitchen" summary; omit to hide that block. */
  kitchenNote?: { quote: string; meta: string }
  /** The staff-notes thread (newest first). */
  staffNotes: CustomerProfileStaffNote[]
  /** Called with the composer's text when the staff member sends a note. */
  onAddNote: (body: string) => void
  /** Disables the composer while a note is in flight. */
  addingNote?: boolean
  /** When true the staff-notes thread shows a loading placeholder instead of the list. */
  notesLoading?: boolean
  /**
   * `panel` (default) is the desktop sidebar: a bordered `surface-raised` column that leads with the
   * avatar, name and actions. `headless` is the mobile "Overview" tab: no avatar/name/actions header,
   * no border or background — it starts at the info list (the name + actions live in the mobile title
   * row instead). Figma 6338:121549.
   */
  headless?: boolean
  className?: string
}

/**
 * CustomerProfile — the customer "Profile" panel from the detail redesign (Figma 6338:120568): the
 * avatar + name, the Delete / Copy-number actions, the labelled info list, the aggregated kitchen-note
 * card, and the staff-notes thread with a composer. Presentational: all data and handlers come in via
 * props. Used as the fixed right sidebar on desktop and inside the "Overview" tab on mobile.
 */
export function CustomerProfile({
  name,
  onDelete,
  onCopyNumber,
  info,
  kitchenNote,
  staffNotes,
  onAddNote,
  addingNote = false,
  notesLoading = false,
  headless = false,
  className,
}: Readonly<CustomerProfileProps>) {
  const [draft, setDraft] = useState('')
  const submit = () => {
    const body = draft.trim()
    if (!body || addingNote) return
    onAddNote(body)
    setDraft('')
  }

  const Wrapper = headless ? 'div' : 'aside'

  return (
    <Wrapper
      className={cn(
        headless
          ? 'flex flex-col items-stretch gap-[20px]'
          : 'flex flex-col items-center gap-[20px] border-l border-border-cool bg-surface-raised px-[24px] py-[32px]',
        className,
      )}
    >
      {!headless && (
        <>
          {/* Avatar — a filled-brand circle with the guest's initials. */}
          <span className="flex size-[64px] shrink-0 items-center justify-center rounded-full bg-brand text-[22px] font-semibold leading-5 tracking-[-0.088px] text-white">
            {initialsOf(name) ?? '—'}
          </span>

          <p className="text-center text-[26px] font-medium leading-[32px] tracking-[-0.65px] text-text">
            {name}
          </p>

          <div className="flex items-center gap-[8px]">
            <button
              type="button"
              onClick={onDelete}
              aria-label={`Delete ${name}`}
              className="flex items-center rounded-[17px] border border-border-cool bg-panel p-[8px] text-text-danger transition-colors hover:bg-action-secondary-hover"
            >
              <Trash2 size={16} />
            </button>
            <button
              type="button"
              onClick={onCopyNumber}
              className="flex items-center rounded-[18px] border border-border-cool bg-panel px-[14px] py-[7px] text-[15px] font-normal leading-5 tracking-[-0.06px] text-text transition-colors hover:bg-action-secondary-hover"
            >
              Copy number
            </button>
          </div>
        </>
      )}

      {/* On mobile Overview (headless) the info list leads with a divider, since there's no header. */}
      {headless && <div className="h-px w-full bg-border-cool" />}

      {/* Info list */}
      <div className="flex w-full flex-col gap-[16px] pt-[8px]">
        {info.map((row) => (
          <div key={row.label} className="flex w-full items-center gap-[10px]">
            <span className="flex size-[16px] shrink-0 items-center justify-center text-text-muted">
              {row.icon}
            </span>
            <span className="min-w-0 flex-1 text-[15px] font-normal leading-5 tracking-[-0.06px] text-text-muted">
              {row.label}
            </span>
            <span
              className={cn(
                'shrink-0 whitespace-nowrap text-[15px] font-normal leading-5 tracking-[-0.06px]',
                row.valueBrand ? 'text-brand' : 'text-text',
              )}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {kitchenNote ? (
        <>
          <div className="h-px w-full bg-border-cool" />
          <div className="flex w-full flex-col gap-[10px]">
            <p className="text-[15px] font-normal leading-5 tracking-[-0.06px] text-text">
              Notes for the kitchen
            </p>
            <div className="flex w-full flex-col gap-[4px] rounded-[10px] bg-surface-note px-[14px] py-[12px]">
              <p className="text-[15px] font-normal leading-5 text-text">{kitchenNote.quote}</p>
              <p className="text-[14px] font-normal leading-5 text-text-muted">{kitchenNote.meta}</p>
            </div>
          </div>
        </>
      ) : null}

      <div className="h-px w-full bg-border-cool" />

      {/* Staff notes */}
      <div className="flex w-full flex-col gap-[12px]">
        <p className="text-[15px] font-normal leading-5 tracking-[-0.06px] text-text">Staff notes</p>

        {notesLoading ? (
          <p className="text-[15px] font-normal leading-5 text-text-muted">Loading notes…</p>
        ) : (
          staffNotes.map((note) => (
            <div key={note.id} className="flex w-full items-start gap-[10px]">
              <span className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-badge-bg text-[14px] font-semibold leading-5 tracking-[-0.056px] text-brand">
                {initialsOf(note.author) ?? '—'}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                <div className="flex items-center gap-[8px]">
                  <span className="text-[15px] font-normal leading-5 tracking-[-0.06px] text-text">
                    {note.author || 'Staff'}
                  </span>
                  <span className="text-[14px] font-normal leading-5 text-text-muted">{note.when}</span>
                </div>
                <p className="text-[15px] font-normal leading-5 text-text">{note.body}</p>
              </div>
            </div>
          ))
        )}

        {/* Composer */}
        <div className="flex w-full flex-col items-end gap-[18px] rounded-[10px] border border-border-cool bg-panel py-[12px] pl-[14px] pr-[12px]">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit()
            }}
            rows={2}
            placeholder="Write a note for your team"
            aria-label="Write a staff note"
            className="w-full resize-none border-0 bg-transparent p-0 text-[15px] font-normal leading-5 tracking-[-0.06px] text-text placeholder:text-text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={submit}
            disabled={addingNote || draft.trim().length === 0}
            aria-label="Add staff note"
            className="flex items-center rounded-[14px] bg-brand p-[6px] text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </Wrapper>
  )
}
