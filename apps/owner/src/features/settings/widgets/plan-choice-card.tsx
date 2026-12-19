import { Badge, Box, Row, Stack, Text } from '@servd/ui'
import { Check } from '@icons'

/**
 * PlanChoiceCard — the plan picker's card (settings/billing/plan), matching Figma 208:59918. A richer
 * variant than the shared `PlanCard`: no in-card CTA (the whole card is the selection target), a
 * "Current plan" badge beside the name, and an "Add-ons" section under "What's included". Kept
 * app-local per the shared-vs-separate rule — the shared PlanCard stays as-is for other uses.
 */
export function PlanChoiceCard({
  name,
  price,
  period,
  tagline,
  included,
  addOns,
  current,
  selected,
  onSelect,
}: {
  name: string
  price: string
  period: string
  tagline: string
  included: string[]
  addOns: string[]
  current: boolean
  selected: boolean
  onSelect: () => void
}) {
  return (
    <Box
      as="button"
      border={selected ? undefined : 'border'}
      radius="card"
      bg={selected ? 'brand-muted' : 'panel'}
      style={{
        textAlign: 'left',
        width: '100%',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        padding: 0,
        border: selected ? '2px solid var(--color-brand-primary)' : undefined,
      }}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <Stack gap={1} style={{ padding: '20px 22px 16px' }}>
        <Row gap={2} align="center" style={{ flexWrap: 'wrap' }}>
          <Text weight="medium">{name}</Text>
          {current ? <Badge variant="default">Current plan</Badge> : null}
        </Row>
        <Row gap={2} align="end" style={{ whiteSpace: 'nowrap' }}>
          <Text size="2xl" weight="semibold">
            {price}
          </Text>
          <Text size="sm" tone="text-muted">
            {period}
          </Text>
        </Row>
        <Text size="sm" tone="text-muted">
          {tagline}
        </Text>
      </Stack>

      <Box style={{ borderTop: '1px solid var(--color-border)', padding: '18px 22px 22px', flex: 1 }}>
        <Stack gap={3}>
          <Text weight="medium">What&apos;s included</Text>
          {included.map((f) => (
            <Row key={f} gap={2} align="center">
              <Check size={16} style={{ flexShrink: 0, color: 'var(--color-positive)' }} />
              <Text size="sm">{f}</Text>
            </Row>
          ))}
          {addOns.length > 0 ? (
            <Stack gap={2} style={{ marginTop: 6 }}>
              <Text size="sm" tone="text-muted" weight="medium">
                Add-ons
              </Text>
              {addOns.map((a) => (
                <Text key={a} size="sm" tone="text-muted">
                  {a}
                </Text>
              ))}
            </Stack>
          ) : null}
        </Stack>
      </Box>
    </Box>
  )
}
