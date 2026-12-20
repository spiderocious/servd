import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { DataTable, ErrorState, Input, QueryState, Row, Stack, Text } from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { Search } from '@icons'
import { useCodes } from './api/use-codes'
import type { CodeView } from '../../api/types'
import { SeverityBadge } from './widgets/severity-badge'

/**
 * Admin · Codes registry.
 *
 * @figma-screen Admin · Codes registry (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/codes
 *
 * A searchable browser over the platform's stable `SV-…` outcome codes. Filtering is client-side over
 * the full list (the registry is small and static). A row opens the trace-a-code detail.
 */
export function CodesScreen() {
  const navigate = useNavigate()
  const codesQ = useCodes()
  const { data } = codesQ
  const [search, setSearch] = useState('')

  const rows = useMemo(() => {
    const all = data ?? []
    const q = search.toLowerCase().trim()
    if (!q) return all
    return all.filter(
      (c) =>
        c.identity.toLowerCase().includes(q) ||
        c.messageKey.toLowerCase().includes(q) ||
        c.message.toLowerCase().includes(q),
    )
  }, [data, search])

  const columns: DataTableColumn<CodeView>[] = useMemo(
    () => [
      {
        key: 'identity',
        header: 'Code',
        cardTitle: true,
        cell: (c) => (
          <Text weight="medium" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {c.identity}
          </Text>
        ),
      },
      { key: 'severity', header: 'Severity', cell: (c) => <SeverityBadge severity={c.severity} /> },
      {
        key: 'http',
        header: 'HTTP',
        align: 'center',
        width: '80px',
        cell: (c) => <Text tone="text-muted">{c.httpStatus}</Text>,
      },
      {
        key: 'message',
        header: 'Message',
        cell: (c) => (
          <Stack gap={1}>
            <Text truncate>{c.message}</Text>
            <Text size="body-sm" tone="text-muted">
              {c.messageKey}
            </Text>
          </Stack>
        ),
      },
    ],
    [],
  )

  return (
    <Stack gap={6}>
      <Row>
        <Text as="h1" size="display" weight="medium">
          Codes registry
        </Text>
      </Row>

      <div style={{ maxWidth: 360 }}>
        <Input
          type="search"
          placeholder="Search code, key, or message…"
          value={search}
          leftElement={<Search size={16} />}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <QueryState
        query={codesQ}
        skeleton={<DataTable label="Codes" columns={columns} rows={[]} rowKey={(c) => c.identity} loading />}
        error={(_err, retry) => (
          <ErrorState
            title="Couldn't load the codes registry"
            message="Try again in a moment."
            onRetry={retry}
          />
        )}
      >
        {() => (
          <DataTable
            label="Codes"
            columns={columns}
            rows={rows}
            rowKey={(c) => c.identity}
            onRowClick={(c) => navigate(ROUTES.ADMIN.CODE_DETAIL.absPath.replace(':code', c.identity))}
            emptyState={
              <Stack gap={2} align="center">
                <Text weight="medium">No codes match</Text>
                <Text size="body-sm" tone="text-muted">
                  Try a different search.
                </Text>
              </Stack>
            }
          />
        )}
      </QueryState>
    </Stack>
  )
}
