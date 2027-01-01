import { DateRangePicker, Row, Spacer, Stack, Text, Button, useBreakpoint } from '@servd/ui'
import { useCan } from '@servd/cosmos'
import type { DateRangeOption } from '@servd/ui'
import { Download } from '@icons'
import { useReportExport } from '../api/use-report-export'
import type { ExportKind, ReportRange } from '../types/reports'

/** The report windows, shared by every report screen's range picker. */
export const RANGES: DateRangeOption[] = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: 'mtd', label: 'Month to date' },
]

/**
 * Shared report page header: title + description on the left, a date-range picker and a real
 * Export PDF button on the right. The export fires the `kind` report over the current `range`
 * through the async export engine; progress + the download live in the floating export tray.
 * Ports `PageHeader` (report-ui.tsx); the button used to be a fake toast (note-01 #11).
 */
export function ReportHeader({
  title,
  description,
  range,
  onRange,
  exportKind,
}: Readonly<{
  title: string
  description: string
  range: ReportRange
  onRange: (r: ReportRange) => void
  /** Which report this header exports. Omit to hide the Export button (no exportable report). */
  exportKind?: ExportKind
}>) {
  const isPhone = useBreakpoint() === 'base'
  const { start, busy } = useReportExport(exportKind ?? 'summary', range)
  const canExport = useCan('report.export.pdf')
  const showExport = exportKind !== undefined && canExport
  const exportLabel = busy ? 'Preparing…' : 'Export PDF'

  if (isPhone) {
    // Figma mobile 2082:10447: title, then the range picker on its own row, then a full-width
    // Export button. The picker stays a left-aligned pill (its natural width); the Export button —
    // the primary action in the Figma frame — spans full width.
    return (
      <Stack gap={3}>
        <Text as="h1" size="display" weight="medium">
          {title}
        </Text>
        <Row gap={2} align="center">
          <DateRangePicker
            value={range}
            onChange={(v) => onRange(v as ReportRange)}
            options={RANGES}
            withIcon
          />
        </Row>
        {showExport ? (
          <Button
            variant="primary"
            fullWidth
            loading={busy}
            disabled={busy}
            leftIcon={<Download size={16} />}
            onClick={start}
          >
            {exportLabel}
          </Button>
        ) : null}
        <Text tone="text-muted">{description}</Text>
      </Stack>
    )
  }

  return (
    <Stack gap={3}>
      <Row gap={4} align="center">
        <Text as="h1" size="display" weight="medium">
          {title}
        </Text>
        <Spacer grow />
        <DateRangePicker
          value={range}
          onChange={(v) => onRange(v as ReportRange)}
          options={RANGES}
          withIcon
        />
        {showExport ? (
          <Button
            variant="primary"
            loading={busy}
            disabled={busy}
            leftIcon={<Download size={16} />}
            onClick={start}
          >
            {exportLabel}
          </Button>
        ) : null}
      </Row>
      <Text tone="text-muted">{description}</Text>
    </Stack>
  )
}
