import { useState } from 'react'
import { Badge, Box, Button, Divider, Row, Spacer, Spinner, Stack, Text, useToast } from '@servd/ui'
import { Plus } from '@icons'
import { Fragment } from 'react'
import { FinanceTabs } from './widgets/finance-tabs'
import { AddAccountModal } from './widgets/add-account-modal'
import { usePayoutAccounts, useSetDefaultAccount } from './api/use-payouts'
import type { PayoutAccount } from './types/payout'

function AccountRow({
  account,
  onSetDefault,
  busy,
}: Readonly<{ account: PayoutAccount; onSetDefault: (id: string) => void; busy: boolean }>) {
  return (
    <Box py={4} px={4}>
      <Row gap={4} align="center">
        <Stack gap={1}>
          <Text weight="medium">{account.accountName}</Text>
          <Text size="sm" tone="text-muted">
            {account.accountNumber}
          </Text>
        </Stack>
        <Spacer grow />
        {account.isDefault ? <Badge variant="positive">Default</Badge> : null}
        {!account.verified ? <Badge variant="default">Unverified</Badge> : null}
        {account.verified && !account.isDefault ? (
          <Button variant="secondary" size="sm" onClick={() => onSetDefault(account.id)} loading={busy}>
            Make default
          </Button>
        ) : null}
      </Row>
    </Box>
  )
}

/**
 * @figma-screen Owner · Finance · Payout accounts
 * @figma-status no-design (NET-NEW, sprint 004 Stage D — NOTE-16)
 * @figma-verified 2026-12-18 (ported 2026-12-19)
 * @route /owner/payouts/accounts
 *
 * The bank accounts payouts can go to. An account must be verified before it can receive a payout.
 * Add an account (with live bank name-enquiry) or set one as the default. Set-default is optimistic.
 */
export function PayoutAccountsScreen() {
  const { toast } = useToast()
  const [addOpen, setAddOpen] = useState(false)
  const [busyId, setBusyId] = useState<string | null>(null)

  const accountsQ = usePayoutAccounts()
  const setDefaultM = useSetDefaultAccount()
  const accounts = accountsQ.data ?? []

  async function handleSetDefault(id: string) {
    setBusyId(id)
    try {
      await setDefaultM.mutateAsync(id)
      toast('Default payout account updated', 'success')
    } catch {
      toast('Could not update the default account.', 'error')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <Stack gap={6}>
      <FinanceTabs />

      <Row gap={4} align="start">
        <Stack gap={3}>
          <Text as="h1" size="display" weight="medium">
            Payout accounts
          </Text>
          <Text tone="text-muted">
            Bank accounts you can pay out to. An account must be verified before it can receive a payout.
          </Text>
        </Stack>
        <Spacer grow />
        <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setAddOpen(true)}>
          Add account
        </Button>
      </Row>

      {accountsQ.isLoading ? (
        <Box py={8}>
          <Spinner size="lg" />
        </Box>
      ) : accounts.length === 0 ? (
        <Box border="border" radius="card" p={8}>
          <Text tone="text-muted" align="center">
            No payout accounts yet. Add one to request a payout.
          </Text>
        </Box>
      ) : (
        <Box border="border" radius="card">
          <Stack>
            {accounts.map((a, i) => (
              <Fragment key={a.id}>
                {i > 0 ? <Divider /> : null}
                <AccountRow account={a} onSetDefault={handleSetDefault} busy={busyId === a.id} />
              </Fragment>
            ))}
          </Stack>
        </Box>
      )}

      <AddAccountModal open={addOpen} onClose={() => setAddOpen(false)} />
    </Stack>
  )
}
