import { useState, type ReactNode } from 'react'
import { Box, Button, Divider, EmptyState, Row, Select, Spinner, Stack, Switch, Text, useToast } from '@servd/ui'
import { Banknote, Plus, Shield } from '@icons'
import { usePreferences } from '../api/use-business'
import { useBanks, usePayoutAccounts, usePayoutPin, useSetDefaultAccount } from '../api/use-payout-settings'
import { formatDate } from '../helpers/format-payout-date'
import { SettingsHeader } from '../widgets/settings-chrome'
import { AddPayoutAccountModal } from '../widgets/add-payout-account-modal'
import { ChangePayoutPinModal } from '../widgets/change-payout-pin-modal'
import { PayoutAccountsTable } from '../widgets/payout-accounts-table'

const SCHEDULES = [
  { value: 'daily_6am', label: 'Every day at 6:00 am' },
  { value: 'weekdays_6am', label: 'Weekdays at 6:00 am' },
  { value: 'weekly_mon_6am', label: 'Every Monday at 6:00 am' },
]
const MINIMUMS = [1000, 2000, 5000, 10000, 20000, 50000]
const APPROVERS = [
  { value: 'owners_only', label: 'Owners only' },
  { value: 'owners_and_managers', label: 'Owners and managers' },
]

const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`

/** One row of the payout-settings card: title + description left, the control right. */
function SettingRow({ title, description, control }: Readonly<{ title: string; description: string; control: ReactNode }>) {
  return (
    <Row gap={4} style={{ paddingBlock: 18 }}>
      <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
        <Text size="sm" weight="medium">
          {title}
        </Text>
        <Text size="body-sm" tone="text-muted">
          {description}
        </Text>
      </Stack>
      {control}
    </Row>
  )
}

/**
 * Settings › Payouts (Figma 6142:42085): the payout accounts table (+ Add account → details → emailed
 * code) and the payout-settings card. Toggles/selects save immediately onto the business preferences.
 * A duplicate view of Finance › Payout accounts (decided 2026-12-30), sharing the same server data.
 */
export function PayoutsTab() {
  const { toast } = useToast()
  const accountsQ = usePayoutAccounts()
  const banksQ = useBanks()
  const pinQ = usePayoutPin()
  const setDefaultM = useSetDefaultAccount()
  const { prefs, isLoading, savePatch } = usePreferences()
  const [addOpen, setAddOpen] = useState(false)
  const [pinOpen, setPinOpen] = useState(false)

  const accounts = accountsQ.data ?? []
  const save = (patch: Parameters<typeof savePatch>[0]) =>
    savePatch(patch, { onError: () => toast('Could not save that change.', 'error') })

  if (isLoading) {
    return (
      <Box py={8}>
        <Spinner size="lg" />
      </Box>
    )
  }

  return (
    <Stack gap={8}>
      <Stack gap={4}>
        <SettingsHeader
          title="Payout accounts"
          description="Bank accounts Servd can send your money to. Only the owner can add, change or remove them."
          actions={
            <Button variant="secondary" leftIcon={<Plus size={16} />} onClick={() => setAddOpen(true)}>
              Add account
            </Button>
          }
        />
        {accountsQ.isSuccess && accounts.length === 0 ? (
          <EmptyState
            icon={<Banknote size={24} />}
            title="No payout accounts yet"
            message="Add a bank account so you can request a payout and get paid."
          />
        ) : (
          <PayoutAccountsTable
            accounts={accounts}
            banks={banksQ.data ?? []}
            loading={accountsQ.isLoading}
            onMakeDefault={(id) =>
              setDefaultM.mutate(id, {
                onSuccess: () => toast('Default payout account updated', 'success'),
                onError: () => toast('Could not update the default account.', 'error'),
              })
            }
          />
        )}
        <Row gap={2}>
          <Shield size={16} />
          <Text size="body-sm" tone="text-muted">
            New accounts can receive payouts 24 hours after they’re added. We email the owner whenever an account changes.
          </Text>
        </Row>
      </Stack>

      <Stack gap={4}>
        <SettingsHeader title="Payout settings" description="How and when money leaves Servd for your bank." />
        <Box border="border" radius="card" bg="panel" style={{ paddingInline: 20 }}>
          <SettingRow
            title="Automatic payouts"
            description="Send your available balance to the default account on a schedule, with no request needed."
            control={<Switch checked={prefs.autoPayouts} onCheckedChange={(v) => save({ autoPayouts: v })} aria-label="Automatic payouts" />}
          />
          <Divider />
          <SettingRow
            title="Payout schedule"
            description="When automatic payouts run. Weekends and public holidays move to the next working day."
            control={
              <Select value={prefs.payoutSchedule} onChange={(e) => save({ payoutSchedule: e.target.value })} aria-label="Payout schedule">
                {SCHEDULES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </Select>
            }
          />
          <Divider />
          <SettingRow
            title="Minimum payout"
            description="Automatic and manual payouts below this amount wait until the balance is higher."
            control={
              <Select value={String(prefs.minPayout)} onChange={(e) => save({ minPayout: Number(e.target.value) })} aria-label="Minimum payout">
                {MINIMUMS.map((m) => (
                  <option key={m} value={m}>
                    {naira(m)}
                  </option>
                ))}
              </Select>
            }
          />
          <Divider />
          <SettingRow
            title="Managers can request payouts"
            description="Managers can ask for a payout. Nothing is sent until an owner approves it."
            control={
              <Switch
                checked={prefs.managersCanRequestPayouts}
                onCheckedChange={(v) => save({ managersCanRequestPayouts: v })}
                aria-label="Managers can request payouts"
              />
            }
          />
          <Divider />
          <SettingRow
            title="Approve payouts"
            description="Who can approve a manager’s payout request."
            control={
              <Select value={prefs.payoutApprover} onChange={(e) => save({ payoutApprover: e.target.value })} aria-label="Approve payouts">
                {APPROVERS.map((a) => (
                  <option key={a.value} value={a.value}>
                    {a.label}
                  </option>
                ))}
              </Select>
            }
          />
          <Divider />
          <SettingRow
            title="Payout PIN"
            description={`Asked every time someone sends or approves a payout.${pinQ.data?.changedAt ? ` Last changed ${formatDate(pinQ.data.changedAt)}.` : ''}`}
            control={
              <Button variant="secondary" onClick={() => setPinOpen(true)}>
                {pinQ.data?.isSet ? 'Change PIN' : 'Set PIN'}
              </Button>
            }
          />
          <Divider />
          <SettingRow
            title="Payout alerts"
            description="Email and in-app alerts when a payout is requested, sent or fails."
            control={<Switch checked={prefs.payoutAlerts} onCheckedChange={(v) => save({ payoutAlerts: v })} aria-label="Payout alerts" />}
          />
        </Box>
      </Stack>

      <AddPayoutAccountModal open={addOpen} onClose={() => setAddOpen(false)} />
      <ChangePayoutPinModal open={pinOpen} onClose={() => setPinOpen(false)} hasPin={pinQ.data?.isSet ?? false} />
    </Stack>
  )
}
