import { useState } from 'react'
import { formatMoney } from '@servd/core'
import {
  Badge,
  Box,
  Button,
  Divider,
  EmptyState,
  Grid,
  Input,
  Modal,
  QueryState,
  Row,
  Skeleton,
  Spacer,
  Stack,
  Text,
} from '@servd/ui'
import { Wallet, Search } from '@icons'
import { Surface, IconTile } from '../../../widgets/surface'
import {
  usePlatformOverview,
  useWalletDetail,
  useTopUpWallet,
  useFreezeWallet,
  type WalletView,
} from '../api/use-money'

/** Human labels for the wallet kinds Servd holds (the overview tiles). */
const PLATFORM_LABEL: Record<string, string> = {
  fee_revenue: 'Fee revenue',
  tax_held: 'VAT held (FIRS)',
  subscription_revenue: 'Subscriptions',
  provider_clearing: 'Provider clearing',
  payout_clearing: 'Payout clearing',
  platform_funding: 'Platform funding',
  external: 'External (boundary)',
}

/**
 * Admin · Servd money (sprint 015). Two parts: the platform overview (Servd's own balances — fee,
 * VAT held, subscription income, the clearing floats, funding) and a wallet lookup by its 10-digit
 * servd_account_number, with its journal feed, a top-up (from platform_funding) and freeze. Composes
 * @servd/ui only — zero Tailwind.
 */
export function WalletsSection() {
  const overviewQ = usePlatformOverview()
  return (
    <Stack gap={5}>
      <Row align="center" gap={3}>
        <IconTile>
          <Wallet size={20} />
        </IconTile>
        <Stack gap={1}>
          <Text weight="medium" size="lg">
            Servd money
          </Text>
          <Text size="sm" tone="text-muted">
            Our own balances — fee income, VAT held, subscriptions and the clearing floats.
          </Text>
        </Stack>
      </Row>

      <QueryState
        query={overviewQ}
        skeleton={
          <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={4}>
            <Skeleton height={96} rounded="md" />
            <Skeleton height={96} rounded="md" />
            <Skeleton height={96} rounded="md" />
          </Grid>
        }
      >
        {(data) => (
          <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={4}>
            {data.wallets.map((w) => (
              <PlatformTile key={w.id} wallet={w} />
            ))}
          </Grid>
        )}
      </QueryState>

      <Divider />
      <WalletLookup />
    </Stack>
  )
}

function PlatformTile({ wallet }: { wallet: WalletView }) {
  return (
    <Surface padding={16}>
      <Stack gap={1}>
        <Text size="sm" tone="text-muted">
          {PLATFORM_LABEL[wallet.kind] ?? wallet.kind}
        </Text>
        <Text size="xl" weight="medium">
          {formatMoney(wallet.balance)}
        </Text>
        <Text size="xs" tone="text-muted">
          {wallet.accountNo}
        </Text>
      </Stack>
    </Surface>
  )
}

/** Look up any wallet (business or platform) by its account number, then view / top up / freeze it. */
function WalletLookup() {
  const [query, setQuery] = useState('')
  const accountNo = query.replace(/\D/g, '').slice(0, 10)
  const detailQ = useWalletDetail(accountNo)

  return (
    <Stack gap={4}>
      <Row align="center" gap={3}>
        <IconTile tone="muted">
          <Search size={18} />
        </IconTile>
        <Text weight="medium">Find a wallet by account number</Text>
      </Row>
      <Box style={{ maxWidth: 280 }}>
        <Input
          placeholder="e.g. 9000000019"
          value={query}
          inputMode="numeric"
          onChange={(e) => setQuery(e.target.value)}
        />
      </Box>

      {accountNo.length === 10 ? (
        <QueryState query={detailQ} skeleton={<Skeleton height={160} rounded="md" />}>
          {(data) => <WalletDetailCard wallet={data.wallet} feed={data.feed} />}
        </QueryState>
      ) : (
        <Text size="sm" tone="text-muted">
          Enter a 10-digit account number to see a wallet's balance, status and recent movements.
        </Text>
      )}
    </Stack>
  )
}

function WalletDetailCard({ wallet, feed }: { wallet: WalletView; feed: import('../api/use-money').FeedEntry[] }) {
  const topUp = useTopUpWallet()
  const freeze = useFreezeWallet()
  const [topUpOpen, setTopUpOpen] = useState(false)
  const [naira, setNaira] = useState('')
  const [reason, setReason] = useState('')

  const amountMinor = naira.trim() === '' ? 0 : Math.round(Number(naira) * 100)
  const valid = amountMinor > 0 && !Number.isNaN(amountMinor) && reason.trim() !== ''

  return (
    <Surface>
      <Stack gap={4}>
        <Row align="center" gap={3}>
          <Stack gap={1}>
            <Text weight="medium" size="lg">
              {formatMoney(wallet.balance)}
            </Text>
            <Text size="sm" tone="text-muted">
              {wallet.ownerType} · {wallet.kind} · {wallet.accountNo}
            </Text>
          </Stack>
          <Spacer grow />
          <Badge variant={wallet.status === 'frozen' ? 'negative' : 'positive'}>{wallet.status}</Badge>
          <Button variant="secondary" size="sm" onClick={() => setTopUpOpen(true)}>
            Top up / adjust
          </Button>
          <Button
            variant="secondary"
            size="sm"
            loading={freeze.isPending}
            onClick={() => freeze.mutate({ accountNo: wallet.accountNo, frozen: wallet.status !== 'frozen' })}
          >
            {wallet.status === 'frozen' ? 'Unfreeze' : 'Freeze'}
          </Button>
        </Row>

        <Divider />
        <Text size="sm" weight="medium">
          Recent movements
        </Text>
        {feed.length === 0 ? (
          <EmptyState icon={<Wallet size={20} />} title="No movements yet" message="Nothing has touched this wallet." minHeight={120} />
        ) : (
          <Stack gap={2}>
            {feed.map((f) => (
              <Row key={f.lineId} align="center" gap={3}>
                <Text size="sm">{f.journalKind.replace(/_/g, ' ')}</Text>
                <Spacer grow />
                <Text size="sm" tone={f.direction === 'debit' ? 'text-danger' : 'text'} weight="medium">
                  {f.direction === 'debit' ? '−' : '+'}
                  {formatMoney(f.amount)}
                </Text>
              </Row>
            ))}
          </Stack>
        )}
      </Stack>

      <Modal open={topUpOpen} title="Top up this wallet" onClose={() => setTopUpOpen(false)}>
        <Stack gap={4}>
          <Text size="sm" tone="text-muted">
            This moves money from the platform funding wallet into {wallet.accountNo}. It's a balanced,
            audited adjustment.
          </Text>
          <Box style={{ maxWidth: 220 }}>
            <Input placeholder="Amount (₦)" inputMode="decimal" value={naira} onChange={(e) => setNaira(e.target.value)} />
          </Box>
          <Input placeholder="Reason (recorded in the audit log)" value={reason} onChange={(e) => setReason(e.target.value)} />
          <Row>
            <Spacer grow />
            <Button variant="ghost" onClick={() => setTopUpOpen(false)}>
              Cancel
            </Button>
            <Button
              disabled={!valid}
              loading={topUp.isPending}
              onClick={() =>
                topUp.mutate(
                  { accountNo: wallet.accountNo, amountMinor, reason: reason.trim() },
                  {
                    onSuccess: () => {
                      setTopUpOpen(false)
                      setNaira('')
                      setReason('')
                    },
                  },
                )
              }
            >
              Top up
            </Button>
          </Row>
        </Stack>
      </Modal>
    </Surface>
  )
}
