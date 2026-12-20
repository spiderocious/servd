import { Box, Drawer, Row, Stack, Switch, Text } from '@servd/ui'

interface SizeOption {
  id: string
  label: string
  available: boolean
}

export interface SizeToggleDish {
  id: string
  name: string
  meta?: string
  available: boolean
  sizes?: SizeOption[]
  addOns?: SizeOption[]
}

interface SizeToggleDrawerProps {
  dish: SizeToggleDish | null
  onClose: () => void
  onToggleWhole: (next: boolean) => void
  onToggleSize: (sizeId: string, next: boolean) => void
  onToggleAddOn: (addOnId: string, next: boolean) => void
}

function OptionRow({ option, onToggle }: { option: SizeOption; onToggle: (next: boolean) => void }) {
  return (
    <Row justify="between" align="center" gap={3}>
      <Stack gap={1}>
        <Text size="sm" weight="medium">
          {option.label}
        </Text>
        <Text size="xs" tone="text-muted">
          {option.available ? 'Available' : 'Unavailable'}
        </Text>
      </Stack>
      <Switch checked={option.available} onCheckedChange={onToggle} aria-label={`Toggle ${option.label}`} />
    </Row>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box border="border" radius="card" p={4}>
      <Stack gap={3}>
        <Text size="body-sm" weight="semibold">
          {title}
        </Text>
        {children}
      </Stack>
    </Box>
  )
}

/** Per-size / per-add-on availability drawer. Figma 2233:1273 (mobile 2254:1931). */
export function SizeToggleDrawer({
  dish,
  onClose,
  onToggleWhole,
  onToggleSize,
  onToggleAddOn,
}: Readonly<SizeToggleDrawerProps>) {
  const sizes = dish?.sizes ?? []
  const addOns = dish?.addOns ?? []

  return (
    // No explicit direction: the Drawer defaults to a bottom sheet on phone (Figma mobile 2254:1931)
    // and the right drawer at md+ (the kiosk/desktop layout) — see Drawer F-004.
    <Drawer open={!!dish} size="md" title={dish?.name ?? ''} onClose={onClose}>
      {dish && (
        <Stack gap={5}>
          <Text size="body-sm" tone="text-muted">
            Turn off just the sizes or add-ons you&rsquo;ve run out of.
          </Text>

          <Section title="Whole dish">
            <Row justify="between" align="center" gap={3}>
              <Stack gap={1}>
                <Text size="sm" weight="medium">
                  {dish.name}
                </Text>
                {dish.meta && (
                  <Text size="xs" tone="text-muted">
                    {dish.meta}
                  </Text>
                )}
              </Stack>
              <Switch checked={dish.available} onCheckedChange={onToggleWhole} aria-label={`Toggle ${dish.name}`} />
            </Row>
          </Section>

          {sizes.length > 0 && (
            <Section title="Sizes">
              <Stack gap={3}>
                {sizes.map((size) => (
                  <OptionRow key={size.id} option={size} onToggle={(next) => onToggleSize(size.id, next)} />
                ))}
              </Stack>
            </Section>
          )}

          {addOns.length > 0 && (
            <Section title="Add-ons">
              <Stack gap={3}>
                {addOns.map((addOn) => (
                  <OptionRow key={addOn.id} option={addOn} onToggle={(next) => onToggleAddOn(addOn.id, next)} />
                ))}
              </Stack>
            </Section>
          )}

          {addOns.length > 0 && (
            <Text size="xs" tone="text-muted">
              Add-ons are shared. Turning off an add-on takes it off every dish it&rsquo;s on.
            </Text>
          )}
        </Stack>
      )}
    </Drawer>
  )
}
