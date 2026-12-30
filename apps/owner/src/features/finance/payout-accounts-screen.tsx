import { useState } from 'react'
import { Badge, Box, Button, Divider, EmptyState, QueryState, Row, Skeleton, Spacer, Stack, Text, useToast } from '@servd/ui'
import { Plus, Banknote } from '@icons'
import { Fragment } from 'react'
import { FinanceTabs } from './widgets/finance-tabs'
import { AddAccountModal } from './widgets/add-account-modal'
import { PinCancelledError, usePinGate } from '../../app/pin/use-pin-gate'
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
  const gate = usePinGate()
  const accounts = accountsQ.data ?? []

  async function handleSetDefault(id: string) {
    setBusyId(id)
    try {
      await gate.run('payout.default-account', (pinRef) => setDefaultM.mutateAsync({ id, ...(pinRef ? { pinRef } : {}) }), { title: 'Change default payout account' })
      toast('Default payout account updated', 'success')
    } catch (e) {
      if (e instanceof PinCancelledError) return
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

      <QueryState
        query={accountsQ}
        skeleton={
          <Box border="border" radius="card">
            <Stack>
              {[0, 1].map((i) => (
                <Fragment key={i}>
                  {i > 0 ? <Divider /> : null}
                  <Box p={4}>
                    <Row gap={3} align="center">
                      <Skeleton height={40} width={40} rounded="md" />
                      <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
                        <Skeleton height={16} width="40%" />
                        <Skeleton height={14} width="60%" />
                      </Stack>
                    </Row>
                  </Box>
                </Fragment>
              ))}
            </Stack>
          </Box>
        }
        empty={
          <EmptyState
            icon={<Banknote size={24} />}
            title="No payout accounts yet"
            message="Add a bank account so you can request a payout and get paid."
            action={
              <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setAddOpen(true)}>
                Add account
              </Button>
            }
          />
        }
      >
        {() => (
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
      </QueryState>

      <AddAccountModal open={addOpen} onClose={() => setAddOpen(false)} />
      {gate.element}
    </Stack>
  )
}
