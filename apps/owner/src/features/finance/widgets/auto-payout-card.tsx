import { formatMoney } from '@servd/core'
import { Box, Row, Spacer, Stack, Switch, Text } from '@servd/ui'
import type { Money } from '@servd/core'
import { useAutoPayout, useSetAutoPayout } from '../api/use-payouts'
import type { PayoutAccount } from '../types/payout'

/**
 * Automatic-payouts card (sprint 015 §6b / §8a). Mirrors the D-04 Figma control:
 * "Automatic payouts are off — send balance to <bank> …<last4> every day at <time> [Turn on]".
 * Toggling writes scheme.auto_payout on the business `available` wallet (PUT /owner/auto-payout); the
 * worker's daily runAutoPayouts loop then sends the cleared balance to the default account.
 *
 * Needs a default payout account to enable — if none is set yet, the toggle is disabled with a hint
 * (inline, not a toast, per the owner app's error rule).
 */
export function AutoPayoutCard({
  accounts,
  minHint,
}: Readonly<{ accounts: PayoutAccount[]; minHint?: Money }>) {
  const autoQ = useAutoPayout()
  const setAuto = useSetAutoPayout()

  const auto = autoQ.data
  const defaultAccount = accounts.find((a) => a.isDefault) ?? accounts[0] ?? null
  const enabled = auto?.enabled ?? false
  const canToggle = defaultAccount != null && !autoQ.isLoading

  const onToggle = (next: boolean) => {
    if (!defaultAccount) return
    setAuto.mutate(
      next
        ? { enabled: true, accountId: defaultAccount.id, minAmountMinor: auto?.minAmountMinor ?? 0 }
        : { enabled: false },
    )
  }

  const destination = defaultAccount
    ? `${defaultAccount.accountName} ••••${defaultAccount.accountNumber.slice(-4)}`
    : null
  const time = auto?.time && auto.time !== '' ? auto.time : '6:00 am'

  return (
    <Box border="border" radius="card" p={5} bg="panel">
      <Stack gap={3}>
        <Row gap={3} align="center">
          <Stack gap={1}>
            <Text as="h2" size="base" weight="medium">
              Automatic payouts
            </Text>
            <Text size="sm" tone="text-muted">
              {enabled && destination
                ? `On — sending your balance to ${destination} every day at ${time}.`
                : destination
                  ? `Off — turn on to send your balance to ${destination} every day at ${time}.`
                  : 'Add a payout account first to turn on automatic payouts.'}
            </Text>
          </Stack>
          <Spacer grow />
          <Switch
            checked={enabled}
            onCheckedChange={onToggle}
            disabled={!canToggle || setAuto.isPending}
            label="Automatic payouts"
          />
        </Row>

        {minHint && Number(minHint.amount) > 0 ? (
          <Box bg="page" radius="input" p={3}>
            <Text size="sm" tone="text-muted">
              Sends once your cleared balance passes {formatMoney(minHint)}.
            </Text>
          </Box>
        ) : null}

        {setAuto.isError ? (
          <Text size="sm" tone="text-danger">
            Couldn&apos;t update automatic payouts. Please try again.
          </Text>
        ) : null}
      </Stack>
    </Box>
  )
}
