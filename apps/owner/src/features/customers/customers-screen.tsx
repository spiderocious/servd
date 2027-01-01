import { useMemo, useState } from 'react'
import { Allow } from '@servd/cosmos'
import { useNavigate } from 'react-router-dom'
import { Show } from 'meemaw'
import { formatMoneyWhole, ROUTES } from '@servd/core'
import {
  Avatar,
  Badge,
  Box,
  Button,
  DataTable,
  EmptyPanel,
  Input,
  LinkButton,
  NumberedPagination,
  QueryState,
  Row,
  Spacer,
  Stack,
  Text,
} from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { Search, Download, SlidersHorizontal } from '@icons'
import { useCustomers } from './api/use-customers'
import type { CustomerRow } from './types/customers'
import { formatWhen } from './helpers/format-when'
import { downloadCustomersCsv } from './helpers/customers-csv'
import { avatarToneFor } from './helpers/avatar-tone'
import { CustomersEmptyIcon } from './parts/customers-empty-icon'

const customerPath = (phone: string) =>
  ROUTES.OWNER.CUSTOMER_DETAIL.absPath.replace(':phone', encodeURIComponent(phone))

/**
 * Owner · Customers.
 *
 * @route /owner/customers
 *
 * Composition root: the phone-grouped customers list (search, Download CSV, DataTable), with the
 * designed empty state ("No customer details yet → Go to Tables & QR"). A row opens the customer
 * detail page. Sprint 019 F3 — Figma 6242:40391 (list) / 6327:117559 (empty).
 */
export function CustomersScreen() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const query = useCustomers(search, page)

  const columns = useMemo<DataTableColumn<CustomerRow>[]>(
    () => [
      {
        key: 'customer',
        header: 'Customer',
        cardTitle: true,
        cell: (c) => (
          <Row gap={2} align="center">
            <Avatar name={c.name || c.phone} tone={avatarToneFor(c.phone)} size="sm" />
            <Text weight="medium">{c.name || '—'}</Text>
          </Row>
        ),
      },
      { key: 'phone', header: 'Phone', cell: (c) => <Text tone="text-muted">{c.phone}</Text> },
      { key: 'orders', header: 'Orders', cell: (c) => <Text>{c.visits}</Text> },
      {
        key: 'total',
        header: 'Total spent',
        cell: (c) => <Text>{formatMoneyWhole(c.totalSpent)}</Text>,
      },
      {
        key: 'status',
        header: 'Status',
        cell: (c) => (
          <Badge variant={c.status === 'returning' ? 'positive' : 'default'} dot size="sm">
            {c.status === 'returning' ? 'Returning' : 'New'}
          </Badge>
        ),
      },
      {
        key: 'lastOrder',
        header: 'Last order',
        cell: (c) => <Text tone="text-muted">{formatWhen(c.lastOrder)}</Text>,
      },
      {
        key: 'open',
        header: '',
        align: 'end',
        cell: (c) => (
          // Real <a href> for link semantics; click is intercepted for SPA nav (same pattern as the
          // shell nav). stopPropagation so it doesn't also fire the row's onRowClick.
          <LinkButton
            variant="ghost"
            size="sm"
            href={customerPath(c.phone)}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              navigate(customerPath(c.phone))
            }}
          >
            Orders
          </LinkButton>
        ),
      },
    ],
    [],
  )

  const pagesOf = (data: { total: number; pageSize: number }) =>
    Math.max(1, Math.ceil(data.total / data.pageSize))

  return (
    <Box
      style={{
        paddingInline: 'clamp(24px, 6vw, 96px)',
        paddingTop: 48,
        paddingBottom: 24,
      }}
    >
      <Stack gap={6}>
        <Stack gap={2}>
          <Text as="h1" size="display" weight="medium">
            Customers
          </Text>
          <Text tone="text-muted">
            See who your guests are, how often they come back and what they usually order.
          </Text>
        </Stack>

        <Row gap={3} align="center">
          <Box style={{ flex: 1, minWidth: 0 }}>
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              placeholder="Search name or phone number"
              leftElement={<Search size={16} />}
              aria-label="Search customers"
            />
          </Box>
          <Box style={{ flexShrink: 0 }}>
            <Button variant="secondary" leftIcon={<SlidersHorizontal size={16} />}>
              Filter view
            </Button>
          </Box>
          <Allow perm="customer.export.csv">
            <Box style={{ flexShrink: 0 }}>
              <Button
                variant="secondary"
                leftIcon={<Download size={16} />}
                onClick={() => downloadCustomersCsv(query.data?.customers ?? [])}
                disabled={!query.data || query.data.customers.length === 0}
              >
                Download CSV
              </Button>
            </Box>
          </Allow>
        </Row>

        <QueryState
          query={query}
          skeleton={
            <DataTable<CustomerRow> columns={columns} rows={[]} rowKey={(c) => c.phone} loading />
          }
          empty={
            <EmptyPanel
              illustration={<CustomersEmptyIcon />}
              title="No customer details yet"
              message={
                'Customers show up here once you ask guests for their name and phone number when they order. Turn on “Ask for guest details” for any table in Tables & QR. Guests see why you’re asking before they share.'
              }
              action={
                <Button weight="medium" onClick={() => navigate(ROUTES.OWNER.TABLES.absPath)}>
                  Go to Tables & QR
                </Button>
              }
              footnote="You can turn it off again at any time. Saved details stay until you delete them."
            />
          }
          isEmpty={(data) => data.customers.length === 0}
        >
          {(data) => (
            <Stack gap={4}>
              <DataTable<CustomerRow>
                columns={columns}
                rows={data.customers}
                rowKey={(c) => c.phone}
                onRowClick={(c) => navigate(customerPath(c.phone))}
              />
              <Show when={pagesOf(data) > 1}>
                <Row>
                  <Spacer grow />
                  <NumberedPagination
                    page={data.page}
                    pages={pagesOf(data)}
                    onPage={setPage}
                    summary={`Showing ${data.customers.length} of ${data.total}`}
                  />
                </Row>
              </Show>
              <Text tone="text-muted" size="sm">
                Orders with the same phone number are grouped as one customer.
              </Text>
            </Stack>
          )}
        </QueryState>
      </Stack>
    </Box>
  )
}
