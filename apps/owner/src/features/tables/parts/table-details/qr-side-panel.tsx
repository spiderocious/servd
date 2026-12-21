import { Box, FieldLabel, Select, Stack } from '@servd/ui'
import type { OwnerTable, QrStyle } from '../../types/tables'
import { QrDesigner } from '../../widgets/qr-designer'

export interface QrSidePanelProps {
  tables: OwnerTable[]
  currentId: string
  /** "Table 4 · Terrace" for the switcher. */
  describe: (t: OwnerTable) => string
  onSwitch: (id: string) => void
  url: string
  link: string
  tableLabel: string
  style: QrStyle
  onStyleChange: (patch: Partial<QrStyle>) => void
}

/** The right column of the details modal: a table switcher plus the QR designer, on a tinted panel. */
export function QrSidePanel({ tables, currentId, describe, onSwitch, url, link, tableLabel, style, onStyleChange }: Readonly<QrSidePanelProps>) {
  return (
    <Box bg="page" border="border" style={{ borderRadius: 14, padding: 22 }}>
      <Stack gap={5}>
        <Stack gap={2}>
          <FieldLabel htmlFor="details-table-switch" help="Switch to another table without closing this window.">
            Table
          </FieldLabel>
          <Select id="details-table-switch" value={currentId} onChange={(e) => onSwitch(e.target.value)}>
            {tables.map((t) => (
              <option key={t.id} value={t.id}>
                {describe(t)}
              </option>
            ))}
          </Select>
        </Stack>
        <QrDesigner url={url} link={link} tableLabel={tableLabel} style={style} onChange={onStyleChange} />
      </Stack>
    </Box>
  )
}
