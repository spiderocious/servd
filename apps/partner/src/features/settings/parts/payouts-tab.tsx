import { useMemo, useState } from 'react'
import { formatMoneyWhole } from '@servd/core'
import {
  Badge,
  Box,
  Button,
  DataTable,
  Divider,
  EmptyState,
  QueryState,
  Row,
  Select,
  Spacer,
  Stack,
  Switch,
  Text,
  useToast,
} from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { Banknote } from '@icons'
import { usePayoutAccounts, usePinStatus, useAutoPayout, useSetAutoPayout } from '../../payouts/api/use-payouts'
import { bankLabel } from '../../payouts/parts/bank-label'
import { SettingsRow } from './settings-row'
import { ChangePinDialog } from './change-pin-dialog'
import type { PayoutAccount } from '../../../api/types'

const MIN_OPTIONS = [0, 500000, 1000000, 2500000, 500000] // minor units; deduped below

/** Settings → Payouts: payout accounts + the payout-settings card (auto/schedule/minimum/PIN/alerts). */
export function PayoutsTab() {
  const { toast } = useToast()
  const accountsQ = usePayoutAccounts()
  const pinQ = usePinStatus()
  const autoQ = useAutoPayout()
  const setAuto = useSetAutoPayout()
  const [pinOpen, setPinOpen] = useState(false)

  const auto = autoQ.data
  const columns = useMemo<DataTableColumn<PayoutAccount>[]>(
    () => [
      {
        key: 'account',
        header: 'Account',
        cardTitle: true,
        cell: (a) => (
          <Row gap={2} align="center">
            <Text weight="medium">
              {bankLabel(a.bankCode)} {a.accountMasked}
            </Text>
            {a.isDefault ? (
              <Badge variant="brand" size="sm">
                Default
              </Badge>
            ) : null}
          </Row>
        ),
      },
      { key: 'name', header: 'Account name', cell: (a) => <Text tone="text-muted">{a.accountName}</Text> },
      {
        key: 'status',
        header: 'Status',
        cell: (a) => (
          <Badge variant={a.verified ? 'positive' : 'warning'} dot size="sm">
            {a.verified ? 'Verified' : 'Pending'}
          </Badge>
        ),
      },
      { key: 'added', header: 'Added', cell: (a) => <Text tone="text-muted">{formatDate(a.addedAt)}</Text> },
    ],
    [],
  )

  function updateAuto(patch: Partial<{ enabled: boolean; frequency: 'daily' | 'weekly' | 'monthly'; minAmountMinor: number; alertsEnabled: boolean }>) {
    if (!auto) return
    setAuto.mutate(
      {
        enabled: patch.enabled ?? auto.enabled,
        frequency: patch.frequency ?? auto.frequency,
        minAmountMinor: patch.minAmountMinor ?? Number(auto.minAmount.amount),
        alertsEnabled: patch.alertsEnabled ?? auto.alertsEnabled,
      },
      { onError: () => toast('Could not update payout settings.', 'error') },
    )
  }

  const minOptions = Array.from(new Set(MIN_OPTIONS)).sort((a, b) => a - b)

  return (
    <Stack gap={5}>
      <SettingsRow title="Payout accounts" description="Bank accounts Servd can send your earnings to.">
        <Stack gap={3}>
          <Row align="center">
            <Spacer grow />
            <Button variant="secondary" disabled>
              + Add account
            </Button>
          </Row>
          <QueryState
            query={accountsQ}
            skeleton={<DataTable<PayoutAccount> columns={columns} rows={[]} rowKey={(a) => a.id} loading />}
            empty={<EmptyState icon={<Banknote size={20} />} title="No payout account yet" message="Add a bank account to receive your earnings." />}
            isEmpty={(a: PayoutAccount[]) => a.length === 0}
          >
            {(accounts: PayoutAccount[]) => <DataTable<PayoutAccount> columns={columns} rows={accounts} rowKey={(a) => a.id} />}
          </QueryState>
          <Text size="sm" tone="text-muted">
            New accounts can receive payouts 24 hours after they’re added. We email you whenever an account changes.
          </Text>
        </Stack>
      </SettingsRow>

      <Divider />

      <SettingsRow title="Payout settings" description="How and when money leaves Servd for your bank.">
        <Box style={{ padding: 0 }} radius="card" border="border">
          <SettingRowItem
            title="Automatic payouts"
            description="Send your available balance to the default account on a schedule, with no request needed."
          >
            <Switch checked={auto?.enabled ?? false} onCheckedChange={(v) => updateAuto({ enabled: v })} aria-label="Automatic payouts" disabled={!auto} />
          </SettingRowItem>
          <Divider />
          <SettingRowItem title="Payout schedule" description="When automatic payouts run. Weekends and public holidays move to the next working day.">
            <Select value={auto?.frequency ?? 'monthly'} onChange={(e) => updateAuto({ frequency: e.target.value as 'daily' | 'weekly' | 'monthly' })} disabled={!auto}>
              <option value="monthly">1st of every month</option>
              <option value="weekly">Every week</option>
              <option value="daily">Every day</option>
            </Select>
          </SettingRowItem>
          <Divider />
          <SettingRowItem title="Minimum payout" description="Automatic and manual payouts below this amount wait until the balance is higher.">
            <Select
              value={String(auto ? Number(auto.minAmount.amount) : 0)}
              onChange={(e) => updateAuto({ minAmountMinor: Number(e.target.value) })}
              disabled={!auto}
            >
              {minOptions.map((m) => (
                <option key={m} value={m}>
                  {m === 0 ? 'No minimum' : formatMoneyWhole({ amount: m, currency: 'NGN', currencyCode: 'NGN' })}
                </option>
              ))}
            </Select>
          </SettingRowItem>
          <Divider />
          <SettingRowItem title="Payout PIN" description={pinChangedLabel(pinQ.data?.changedAt)}>
            <Button variant="secondary" onClick={() => setPinOpen(true)}>
              {pinQ.data?.hasPin ? 'Change PIN' : 'Set PIN'}
            </Button>
          </SettingRowItem>
          <Divider />
          <SettingRowItem title="Payout alerts" description="Email and in-app alerts when a payout is requested, sent or fails.">
            <Switch checked={auto?.alertsEnabled ?? true} onCheckedChange={(v) => updateAuto({ alertsEnabled: v })} aria-label="Payout alerts" disabled={!auto} />
          </SettingRowItem>
        </Box>
      </SettingsRow>

      <ChangePinDialog open={pinOpen} onClose={() => setPinOpen(false)} hasPin={pinQ.data?.hasPin ?? false} />
    </Stack>
  )
}

/** A single row inside the payout-settings card: label on the left, control on the right. */
function SettingRowItem({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <Box style={{ padding: 16 }}>
      <Row gap={3} align="center">
        <Stack gap={1}>
          <Text weight="medium">{title}</Text>
          <Text size="sm" tone="text-muted">
            {description}
          </Text>
        </Stack>
        <Spacer grow />
        {children}
      </Row>
    </Box>
  )
}

function pinChangedLabel(changedAt: string | undefined): string {
  if (!changedAt) return 'Asked every time you request a payout.'
  return `Asked every time you request a payout. Last changed ${formatDate(changedAt)}.`
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })
}
