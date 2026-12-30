import { Badge, BankMark, DataTable, Row, Text, type DataTableColumn, type MenuItem } from '@servd/ui'
import { formatDate, formatReadyAt } from '../helpers/format-payout-date'
import type { Bank, PayoutAccount } from '../types/payouts'

export interface PayoutAccountsTableProps {
  accounts: ReadonlyArray<PayoutAccount>
  banks: ReadonlyArray<Bank>
  loading?: boolean
  onMakeDefault: (id: string) => void
}

function bankName(banks: ReadonlyArray<Bank>, code: string): string {
  return banks.find((b) => b.code === code)?.name ?? 'Bank'
}

/** "•••• 4821" from the masked number the backend returns. */
function maskedTail(n: string): string {
  return `•••• ${n.replace(/\D/g, '').slice(-4)}`
}

/** Settings › Payouts: the owner's payout accounts (Figma 6142:42085) — bank mark + name + last 4, the
 * holder, a Verified / "Ready from …" status, when it was added, and a row menu. */
export function PayoutAccountsTable({ accounts, banks, loading, onMakeDefault }: Readonly<PayoutAccountsTableProps>) {
  const columns: DataTableColumn<PayoutAccount>[] = [
    {
      key: 'account',
      header: 'Account',
      width: '33%',
      cardTitle: true,
      cell: (a) => {
        const name = bankName(banks, a.bankCode)
        return (
          <Row gap={3} style={{ whiteSpace: 'nowrap' }}>
            <BankMark name={name} />
            <Text size="sm" weight="medium" style={{ whiteSpace: 'nowrap' }}>{`${name} ${maskedTail(a.accountNumber)}`}</Text>
            {a.isDefault ? <Badge variant="info">Default</Badge> : null}
          </Row>
        )
      },
    },
    {
      key: 'holder',
      header: 'Account name',
      width: '20%',
      cell: (a) => (
        <Text size="sm" tone="text-muted">
          {a.accountName}
        </Text>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      width: '24%',
      cell: (a) =>
        a.readyAt ? (
          <Badge variant="warning" dot style={{ whiteSpace: 'nowrap' }}>{`Ready from ${formatReadyAt(a.readyAt)}`}</Badge>
        ) : (
          <Badge variant="positive" dot>
            Verified
          </Badge>
        ),
    },
    {
      key: 'added',
      header: 'Added',
      cell: (a) => (
        <Text size="sm" tone="text-muted" style={{ whiteSpace: 'nowrap' }}>
          {formatDate(a.createdAt)}
        </Text>
      ),
    },
  ]
  const rowActions = (a: PayoutAccount): MenuItem[] =>
    a.isDefault || a.readyAt ? [] : [{ label: 'Make default', onSelect: () => onMakeDefault(a.id) }]

  return (
    <DataTable
      label="Payout accounts"
      columns={columns}
      rows={[...accounts]}
      rowKey={(a) => a.id}
      rowActions={rowActions}
      loading={loading}
      loadingRows={3}
    />
  )
}
