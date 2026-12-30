// @figma-part "QR modal" (owner.tables)
import { useMemo, useState } from 'react'
import { Box, Button, Center, QrStage, Row, Sheet, Spinner, SplitButton, Stack, Text } from '@servd/ui'
import type { QrCardOptions } from '@servd/ui'
import { useBusinessProfile } from '../../../app/shell/api/use-business'
import { CheckCircle2, FileAddLine, ImageIcon, Link2, Printer } from '@icons'
import { useTableQr } from '../api/use-tables'
import { displayLink } from '../helpers/qr-link'
import type { QrFormat } from '../helpers/qr-file'
import { withStyleDefaults } from '../helpers/qr-style'
import type { OwnerTable } from '../types/tables'
import { useQrActions } from '../utils/use-qr-actions'

export interface TableQrSheetProps {
  table: OwnerTable
  /** The area's name, for the "Guests at … on the …" line. */
  areaName: string | null
  /** The header title: "Table created" right after creating, otherwise the table's name. */
  title: string
  onClose: () => void
  onAddAnother: () => void
  /** The pencil on the stage: open the table's full details. */
  onEdit: () => void
}

/**
 * The QR panel for one table (Figma 2164:15241): a success header, the live QR card, Download (PNG ⌄ SVG),
 * Print and Copy link, and "Add another table" / "Done". Shown right after a table is created (title "Table
 * created") and from "View QR" on a row (title = the table's name).
 */
export function TableQrSheet({ table, areaName, title, onClose, onAddAnother, onEdit }: Readonly<TableQrSheetProps>) {
  const qrQ = useTableQr(table.id)
  const url = qrQ.data?.url ?? table.qrUrl ?? ''
  const style = useMemo(() => withStyleDefaults(table.qrStyle), [table.qrStyle])
  const caption = style.label || table.label
  const link = displayLink(url)

  const logoUrl = useBusinessProfile().data?.logoUrl ?? null
  const card: QrCardOptions = { value: url, colour: style.colour, logo: style.logo, logoUrl, frame: style.frame, cta: style.cta, caption, link }
  const actions = useQrActions(card, url)
  const [format, setFormat] = useState<QrFormat>('png')

  return (
    <Sheet
      open
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="secondary" weight="medium" leftIcon={<FileAddLine size={16} />} onClick={onAddAnother}>
            Add another table
          </Button>
          <Button weight="medium" leftIcon={<CheckCircle2 size={16} />} onClick={onClose}>
            Done
          </Button>
        </>
      }
    >
      <Stack gap={5}>
        <Stack gap={3} align="center" style={{ paddingTop: 24 }}>
          <Center style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: 'var(--color-positive-bg)', color: 'var(--color-positive)' }}>
            <Text as="span" size="2xl" weight="semibold" style={{ color: 'inherit' }}>
              ✓
            </Text>
          </Center>
          <Text as="p" size="xl" weight="semibold" align="center">
            {table.label} is ready
          </Text>
          <Text tone="text-muted" align="center">
            Guests at {table.label}
            {areaName ? ` on the ${areaName}` : ''} can scan to order once you place the QR code.
          </Text>
        </Stack>

        {url ? (
          <QrStage
            value={url}
            colour={style.colour}
            logo={style.logo}
            logoUrl={logoUrl}
            frame={style.frame}
            cta={style.cta}
            caption={caption}
            link={link}
            onEdit={onEdit}
            editLabel="Edit QR code and table details"
          />
        ) : (
          <Box border="border" radius="card" style={{ height: 300 }}>
            <Center style={{ height: '100%' }}>
              {qrQ.isError ? (
                <Text tone="text-danger" role="alert">
                  Couldn’t load the QR code. Close this and try again.
                </Text>
              ) : (
                <Spinner size="lg" />
              )}
            </Center>
          </Box>
        )}

        <Stack gap={2}>
          <SplitButton
            fullWidth
            leftIcon={<ImageIcon size={16} />}
            toggleLabel={format.toUpperCase()}
            menuLabel="Download format"
            disabled={!url || actions.busy !== null}
            onClick={() => void actions.download(format)}
            items={[
              { label: 'PNG image', selected: format === 'png', onSelect: () => setFormat('png') },
              { label: 'SVG (vector, for print)', selected: format === 'svg', onSelect: () => setFormat('svg') },
            ]}
          >
            Download {format.toUpperCase()}
          </SplitButton>
          <Row gap={2}>
            <div style={{ flex: 1 }}>
              <Button variant="secondary" weight="medium" fullWidth leftIcon={<Printer size={16} />} onClick={actions.print} disabled={!url}>
                Print
              </Button>
            </div>
            <div style={{ flex: 1 }}>
              <Button variant="secondary" weight="medium" fullWidth leftIcon={<Link2 size={16} />} onClick={actions.copyLink} disabled={!url}>
                Copy link
              </Button>
            </div>
          </Row>
        </Stack>
      </Stack>
    </Sheet>
  )
}
