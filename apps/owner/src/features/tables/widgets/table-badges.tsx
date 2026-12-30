import type { ReactNode } from 'react'
import { Badge, Center, Text } from '@servd/ui'
import { QrCode } from '@icons'
import type { OwnerTable } from '../types/tables'

/** A small bordered QR glyph tile shown beside a table's guest URL. Ported from the inline `MiniQr`
 * (`owner-tables-screen.tsx:33`). */
export function MiniQr() {
  return (
    <Center
      style={{ width: 34, height: 34, borderRadius: 6, flexShrink: 0, backgroundColor: 'var(--color-panel)', border: '1px solid var(--color-border)' }}
    >
      <QrCode size={18} />
    </Center>
  )
}

/** The brand-tinted square tile showing a table's short label, in the first table-row cell. Ported
 * from the row's label tile (`owner-tables-screen.tsx:206`). The tint is a design token, so a
 * token-only `Center`. */
export function TableLabelTile({ label, size = 36, icon }: { label: string; size?: number; icon?: ReactNode }) {
  return (
    <Center style={{ width: size, height: size, borderRadius: 8, backgroundColor: 'var(--color-badge-bg)', flexShrink: 0 }}>
      {icon ?? (
        <Text as="span" size="sm" weight="semibold" style={{ color: 'var(--color-brand)', whiteSpace: 'nowrap' }}>
          {label}
        </Text>
      )}
    </Center>
  )
}

/** The live state shown in the list (Figma Tables): Paused (ordering off) · Ordering (guests seated) · Free. */
export function TableStatusBadge({ status, occupied = false }: { status: OwnerTable['status']; occupied?: boolean }) {
  if (status === 'paused') return <Badge variant="negative" dot>Paused</Badge>
  return occupied ? <Badge variant="positive" dot>Ordering</Badge> : <Badge variant="default" dot>Free</Badge>
}
