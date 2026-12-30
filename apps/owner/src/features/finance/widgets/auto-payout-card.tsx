import { ActionBanner, Button } from '@servd/ui'
import { RefreshCw } from '@icons'
import { PinCancelledError, usePinGate } from '../../../app/pin/use-pin-gate'
import { useAutoPayout, useSetAutoPayout } from '../api/use-payouts'
import { accountLabel, clockLabel } from '../helpers/format'
import type { PayoutAccount } from '../types/payout'

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/**
 * Automatic payouts banner (Figma Finance › Payouts, D-04): "Automatic payouts are off — Send your available balance
 * to GTBank •••• 4821 every day at 6:00 am, with no request needed. [Turn on]". Turning it on/off writes
 * scheme.auto_payout (PUT /owner/auto-payout) behind a fresh PIN reference; the worker then sends the cleared
 * balance on the Lagos-time schedule. Needs a default payout account (otherwise it says so, inline).
 */
export function AutoPayoutCard({
  accounts,
  bankName,
}: Readonly<{ accounts: PayoutAccount[]; bankName: (code: string) => string | undefined }>) {
  const autoQ = useAutoPayout()
  const setAuto = useSetAutoPayout()
  const gate = usePinGate()

  const auto = autoQ.data
  const target = accounts.find((a) => a.id === auto?.accountId) ?? accounts.find((a) => a.isDefault) ?? accounts[0] ?? null
  const enabled = auto?.enabled ?? false

  const clock = clockLabel(auto?.time && auto.time !== '' ? auto.time : '06:00')
  const when =
    auto?.frequency === 'weekdays'
      ? `on weekdays at ${clock}`
      : auto?.frequency === 'weekly'
        ? `every ${WEEKDAYS[auto.weekday] ?? 'Monday'} at ${clock}`
        : `every day at ${clock}`
  const destination = target ? accountLabel(bankName(target.bankCode), target.accountNumber) : null

  const toggle = () => {
    if (!target) return
    const keep = auto ? { time: auto.time, frequency: auto.frequency, weekday: auto.weekday, minAmountMinor: auto.minAmountMinor } : {}
    const body = enabled ? { enabled: false, ...keep } : { enabled: true, accountId: target.id, ...keep }
    gate
      .run('payout.auto-settings', (pinRef) => setAuto.mutateAsync({ ...body, ...(pinRef ? { pinRef } : {}) }), {
        title: enabled ? 'Turn off automatic payouts' : 'Turn on automatic payouts',
      })
      .catch((e: unknown) => {
        if (!(e instanceof PinCancelledError)) setAuto.reset()
      })
  }

  const description = !target
    ? 'Add a payout account first to turn on automatic payouts.'
    : enabled
      ? `Sending your available balance to ${destination} ${when}, with no request needed.`
      : `Send your available balance to ${destination} ${when}, with no request needed.`

  return (
    <>
      <ActionBanner
        icon={<RefreshCw size={18} />}
        title={enabled ? 'Automatic payouts are on' : 'Automatic payouts are off'}
        description={setAuto.isError ? 'Couldn’t update automatic payouts. Please try again.' : description}
        action={
          <Button variant="secondary" onClick={toggle} disabled={!target || autoQ.isLoading} loading={setAuto.isPending}>
            {enabled ? 'Turn off' : 'Turn on'}
          </Button>
        }
      />
      {gate.element}
    </>
  )
}
