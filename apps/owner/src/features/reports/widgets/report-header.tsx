import { DateRangePicker, Row, Spacer, Stack, Text, Button, useBreakpoint, useToast } from '@servd/ui'
import type { DateRangeOption } from '@servd/ui'
import { Download } from '@icons'
import type { ReportRange } from '../types/reports'

/** The report windows, shared by every report screen's range picker. */
export const RANGES: DateRangeOption[] = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: 'mtd', label: 'Month to date' },
]

/**
 * Shared report page header: title + description on the left, a date-range picker and an Export
 * button on the right. Ports `PageHeader` (report-ui.tsx).
 */
export function ReportHeader({
  title,
  description,
  range,
  onRange,
}: Readonly<{
  title: string
  description: string
  range: ReportRange
  onRange: (r: ReportRange) => void
}>) {
  const { toast } = useToast()
  const isPhone = useBreakpoint() === 'base'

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
        <Button
          variant="primary"
          fullWidth
          leftIcon={<Download size={16} />}
          onClick={() => toast('Report exported', 'success')}
        >
          Export report
        </Button>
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
        <Button
          variant="primary"
          leftIcon={<Download size={16} />}
          onClick={() => toast('Report exported', 'success')}
        >
          Export report
        </Button>
      </Row>
      <Text tone="text-muted">{description}</Text>
    </Stack>
  )
}
