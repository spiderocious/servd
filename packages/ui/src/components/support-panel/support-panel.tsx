import type { ReactNode } from 'react'
import { ChevronLeft } from '@icons'
import { useIsMobile } from '../../primitives/layout/responsive'
import { Drawer } from '../drawer'
import { Modal } from '../modal'

export interface SupportPanelProps {
  open: boolean
  onClose: () => void
  /** The panel heading ("Help & support", or a conversation's subject). */
  title: string
  /** When set, a back arrow shows before the title and calls this. */
  onBack?: () => void
  children: ReactNode
}

/**
 * SupportPanel — the "Help & support" shell: a centred dialog from `md` up and a full-height sheet on phone, with a
 * title row (and an optional back arrow for list ↔ thread). The views (list, thread, new message) are children.
 */
export function SupportPanel({ open, onClose, title, onBack, children }: Readonly<SupportPanelProps>) {
  const isMobile = useIsMobile()
  const body = (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center gap-[8px] pb-[12px]">
        {onBack ? (
          <button type="button" aria-label="Back" onClick={onBack} className="rounded-input p-[4px] text-text-muted hover:bg-page hover:text-text">
            <ChevronLeft size={20} />
          </button>
        ) : null}
        <h2 className="m-0 text-[18px] leading-6 font-semibold text-text">{title}</h2>
      </div>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  )
  if (isMobile) {
    return (
      <Drawer open={open} onClose={onClose} title="Help & support">
        <div className="flex h-[80dvh] flex-col">{body}</div>
      </Drawer>
    )
  }
  return (
    <Modal open={open} onClose={onClose} title="Help & support" width={560}>
      <div className="flex h-[560px] flex-col">{body}</div>
    </Modal>
  )
}
