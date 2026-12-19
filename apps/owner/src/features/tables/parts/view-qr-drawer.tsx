import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { Box, Button, Center, Drawer, Row, Spinner, Stack, Text } from '@servd/ui'
import { Copy, Download, QrCode } from '@icons'
import type { OwnerTable, TableQrInfo } from '../types/tables'

/**
 * The "View QR code" drawer for a table. Fetches the table's QR info and shows a QR placeholder, the
 * guest URL, and copy/download actions. Ported from the old `ViewQrDrawer` — the real QR image is a
 * backend concern (the API returns the URL + token, not a rendered image), so the tile is a glyph
 * placeholder over the real URL, matching the original's intent.
 */
export function ViewQrDrawer({ table, onClose }: { table: OwnerTable; onClose: () => void }) {
  const [copied, setCopied] = useState(false)
  const qrQ = useQuery({
    queryKey: ['owner', 'tables', table.id, 'qr'],
    queryFn: () => apiClient.get<TableQrInfo>(EP.OWNER_TABLE_QR(table.id)),
  })

  const url = qrQ.data?.url ?? table.qrUrl ?? ''

  function copy() {
    void navigator.clipboard?.writeText(url)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <Drawer open onClose={onClose} title={`QR code · ${table.label}`}>
      {qrQ.isLoading ? (
        <Box py={8}>
          <Spinner size="lg" />
        </Box>
      ) : (
        <Stack gap={5}>
          <Center>
            <Center
              style={{ width: 200, height: 200, borderRadius: 12, backgroundColor: 'var(--color-page)', border: '1px solid var(--color-border)' }}
            >
              <QrCode size={120} />
            </Center>
          </Center>
          <Stack gap={1}>
            <Text size="sm" weight="medium">
              Guest link
            </Text>
            <Box bg="page" radius="input" px={3} py={2}>
              <Text size="sm" tone="text-muted" truncate>
                {url || '—'}
              </Text>
            </Box>
          </Stack>
          <Row gap={2}>
            <Button variant="secondary" size="sm" leftIcon={<Copy size={16} />} onClick={copy}>
              {copied ? 'Copied!' : 'Copy link'}
            </Button>
            <Button variant="secondary" size="sm" leftIcon={<Download size={16} />} onClick={() => {}}>
              Download
            </Button>
          </Row>
          <Text size="xs" tone="text-muted">
            Guests scan this code at the table to open the menu, order and pay. A paused table keeps its
            code but asks guests to call a waiter instead.
          </Text>
        </Stack>
      )}
    </Drawer>
  )
}
