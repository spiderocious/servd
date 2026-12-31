import { Box, Button, Row, Spacer, Stack, Text, useToast } from '@servd/ui'
import { useSetAutoPayout, type AutoPayout } from '../api/use-payouts'
import { bankLabel } from './bank-label'
import type { PayoutAccount } from '../../../api/types'

interface AutoPayoutBannerProps {
  auto: AutoPayout | undefined
  account: PayoutAccount | undefined
}

/**
 * The automatic-payouts banner on the Payouts page: a one-line summary of whether auto-payout is on,
 * the destination account, and a toggle. The full schedule/minimum controls live in Settings.
 */
export function AutoPayoutBanner({ auto, account }: Readonly<AutoPayoutBannerProps>) {
  const { toast } = useToast()
  const setAuto = useSetAutoPayout()

  const enabled = auto?.enabled ?? false
  const dest = account ? `${bankLabel(account.bankCode)} ${account.accountMasked}` : 'your default account'

  function toggle() {
    if (!auto) return
    if (!account && !enabled) {
      toast('Add a payout account in Settings first.', 'error')
      return
    }
    setAuto.mutate(
      { enabled: !enabled, frequency: auto.frequency, minAmountMinor: Number(auto.minAmount.amount), alertsEnabled: auto.alertsEnabled },
      {
        onSuccess: () => toast(enabled ? 'Automatic payouts turned off' : 'Automatic payouts turned on', 'success'),
        onError: () => toast('Could not update automatic payouts.', 'error'),
      },
    )
  }

  return (
    <Box style={{ padding: 16 }} radius="card" border="border" bg="page">
      <Row gap={3} align="center">
        <Stack gap={1}>
          <Text weight="medium">{enabled ? 'Automatic payouts are on' : 'Automatic payouts are off'}</Text>
          <Text size="sm" tone="text-muted">
            {enabled
              ? `We send your balance to ${dest} on the 1st of every month, with no request needed.`
              : `Send your balance to ${dest} on the 1st of every month, with no request needed.`}
          </Text>
        </Stack>
        <Spacer grow />
        <Button variant="secondary" onClick={toggle} loading={setAuto.isPending} disabled={!auto}>
          {enabled ? 'Turn off' : 'Turn on'}
        </Button>
      </Row>
    </Box>
  )
}
