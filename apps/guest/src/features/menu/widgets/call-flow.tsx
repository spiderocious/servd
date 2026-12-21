import { useState } from 'react'
import { CallUpdatePill, CallWaiterSheet, WaiterCallModal } from '@servd/ui'
import type { CallReasonView } from '../../../data/types'
import type { WaiterCall } from '../../../data/use-waiter-call'
import { callCopy, pillLabel } from '../helpers/call-copy'

export type CallPanel = 'none' | 'form' | 'status'

/**
 * The whole call-a-waiter experience: the request form (reason chips + note), the status card while the
 * call is live (finding → on the way → arrived, or "taking longer"), and — when the guest closes the card
 * but the call is still live — the floating update pill that reopens it. Controlled by the screen
 * (`panel`) so the header button, the phone FAB and the pill all drive the same state.
 */
export function CallFlow({
  panel,
  onPanel,
  call,
  tableName,
  reasons,
  onRequest,
  onCallAgain,
  onCancel,
  onReset,
}: Readonly<{
  panel: CallPanel
  onPanel: (panel: CallPanel) => void
  call: WaiterCall
  tableName: string
  reasons: CallReasonView[]
  onRequest: (reasonId: string | null, note: string) => void
  onCallAgain: () => void
  onCancel: () => void
  onReset: () => void
}>) {
  const [reasonId, setReasonId] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const live = call.phase !== 'idle'
  const copy = live ? callCopy(call, tableName) : null

  return (
    <>
      {panel === 'form' && !live && (
        <CallWaiterSheet
          tableLabel={tableName}
          reasons={reasons}
          reasonId={reasonId}
          onReasonChange={setReasonId}
          note={note}
          onNoteChange={setNote}
          error={call.error}
          onSubmit={() => {
            onRequest(reasonId, note)
            onPanel('status')
          }}
          onClose={() => onPanel('none')}
        />
      )}

      {panel === 'status' && copy && (
        <WaiterCallModal
          callState={copy.state}
          tag={copy.tag}
          headline={copy.headline}
          subtitle={copy.subtitle}
          seconds={copy.seconds}
          totalSeconds={copy.totalSeconds}
          {...(copy.steps ? { steps: copy.steps } : {})}
          {...(copy.notice ? { notice: copy.notice } : {})}
          {...(copy.primary
            ? {
                primary: {
                  label: copy.primary.label,
                  bell: copy.primary.bell === true,
                  onClick: () => {
                    if (copy.primary?.kind === 'again') onCallAgain()
                    else {
                      onReset()
                      onPanel('none')
                    }
                  },
                },
              }
            : {})}
          {...(copy.canCancel
            ? {
                onCancel: () => {
                  onCancel()
                  onPanel('none')
                },
              }
            : {})}
          onClose={() => {
            // Closing never ends a live call — it just tucks the card away behind the floating pill.
            if (copy.state === 'arrived') onReset()
            onPanel('none')
          }}
        />
      )}

      {panel === 'none' && copy && copy.state !== 'arrived' && (
        <CallUpdatePill label={pillLabel(copy)} onClick={() => onPanel('status')} />
      )}
    </>
  )
}
