import { useImageUpload } from '@servd/api'
import { Box, Button, FormField, Grid, Input, PhotoTile, Row, Select, Stack, Switch, Text, Textarea, useBreakpoint } from '@servd/ui'
import { Plus, X } from '@icons'
import type { DishDraft, DishOption } from '../types/draft'
import { PREP_TIMES, emptyOption } from '../types/draft'

/**
 * The expanded editor for one dish (Figma 2216:18628 "Item 1" card): photo (crop + upload), name,
 * category + prep time, price, a description, the available-to-order toggle, and the Variations /
 * Add-ons tables. Filled variation/add-on rows persist on publish (each becomes a variation set / side
 * set attached to the item — see api/use-publish-dishes.ts); blank rows are ignored.
 *
 * App-local widget: it composes @servd/ui controls; the only inline style left is the brand ring, which
 * has no shared home.
 */
export function DishCard({
  index,
  dish,
  categories,
  onChange,
  onRemove,
  removable,
}: {
  index: number
  dish: DishDraft
  categories: string[]
  onChange: (patch: Partial<DishDraft>) => void
  onRemove: () => void
  removable: boolean
}) {
  const isPhone = useBreakpoint() === 'base'
  const photo = useImageUpload('menu-photo')

  // Crop → upload → keep the public URL on the draft. The flag blocks Publish until the URL exists.
  async function onPhoto(file: File) {
    onChange({ photoUploading: true })
    const url = await photo.upload(file)
    onChange(url ? { photoUrl: url, photoUploading: false } : { photoUploading: false })
  }
  return (
    <Box
      border="border"
      radius="card"
      p={5}
      bg="panel"
      style={{ borderColor: 'var(--color-brand)' }}
    >
      <Stack gap={5}>
        <Row justify="between" align="center">
          <Text size="sm" weight="medium" tone="text-muted">
            Item {index + 1}
          </Text>
          {removable ? (
            <Box as="button" onClick={onRemove} style={{ cursor: 'pointer' }}>
              <Text size="sm" weight="medium" tone="text-danger">
                Remove item
              </Text>
            </Box>
          ) : null}
        </Row>

        {/* Photo beside the fields on tablet/desktop; stacked above them on phone so the fields get
           the full card width (a 132px photo + a 2-up grid leaves the fields too narrow at 375). */}
        <Row gap={5} align="start" style={{ flexDirection: isPhone ? 'column' : 'row' }}>
          <PhotoTile
            value={dish.photoUrl}
            uploading={dish.photoUploading}
            error={photo.errorMessage}
            alt={dish.name || `item ${index + 1}`}
            cropperTitle="Adjust the dish photo"
            onFile={onPhoto}
            onRemove={() => onChange({ photoUrl: null })}
          />

          <Box style={{ flex: 1, minWidth: 0, width: '100%' }}>
            <Stack gap={4}>
              <FormField label="Item name" htmlFor={`${dish.id}-name`}>
                <Input
                  id={`${dish.id}-name`}
                  value={dish.name}
                  onChange={(e) => onChange({ name: e.target.value })}
                  placeholder="Catfish peppersoup"
                  aria-label="Item name"
                />
              </FormField>

              <Grid cols={{ base: 1, md: 2 }} gap={4}>
                <FormField label="Category" htmlFor={`${dish.id}-category`}>
                  <Input
                    id={`${dish.id}-category`}
                    value={dish.category}
                    onChange={(e) => onChange({ category: e.target.value })}
                    placeholder="Peppersoup"
                    aria-label="Category"
                    list={`${dish.id}-category-list`}
                  />
                  <datalist id={`${dish.id}-category-list`}>
                    {categories.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </FormField>
                <FormField label="Prep time" htmlFor={`${dish.id}-prep`}>
                  <Select
                    id={`${dish.id}-prep`}
                    value={dish.prepTime}
                    onChange={(e) => onChange({ prepTime: e.target.value })}
                    aria-label="Prep time"
                  >
                    {PREP_TIMES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </Select>
                </FormField>
              </Grid>

              <Grid cols={{ base: 1, md: 2 }} gap={4}>
                <FormField label="Price (₦)" htmlFor={`${dish.id}-price`}>
                  <Input
                    id={`${dish.id}-price`}
                    value={dish.price}
                    onChange={(e) => onChange({ price: e.target.value })}
                    inputMode="decimal"
                    placeholder="5,500"
                    aria-label="Price in naira"
                  />
                </FormField>
              </Grid>

              <FormField label="Description" htmlFor={`${dish.id}-desc`} hint="Optional. Shown to guests under the dish name.">
                <Textarea
                  id={`${dish.id}-desc`}
                  value={dish.description}
                  onChange={(e) => onChange({ description: e.target.value })}
                  placeholder="Fresh catfish simmered in a fiery scent-leaf and uziza broth."
                  rows={2}
                  aria-label="Description"
                />
              </FormField>
            </Stack>
          </Box>
        </Row>

        <Row justify="between" align="center">
          <Stack gap={1}>
            <Text size="base" weight="medium">
              Available to order
            </Text>
            <Text size="body-sm" tone="text-muted">
              Turn off to mark it sold out. Guests still see it, greyed out.
            </Text>
          </Stack>
          <Switch
            checked={dish.available}
            onCheckedChange={(available) => onChange({ available })}
            aria-label="Available to order"
          />
        </Row>

        <OptionSection
          title="Variations"
          hint="Sizes or versions of this dish, each with its own price."
          addLabel="Add variation"
          namePlaceholder="e.g. Small"
          options={dish.variations}
          onChange={(variations) => onChange({ variations })}
        />

        <OptionSection
          title="Add-ons"
          hint="Optional extras guests can add to this dish."
          addLabel="Add add-on"
          namePlaceholder="e.g. Extra fish"
          options={dish.addOns}
          onChange={(addOns) => onChange({ addOns })}
        />
      </Stack>
    </Box>
  )
}

/** A Variations / Add-ons table: name + ₦ price rows with add/remove (Figma 2216:18628). Not persisted
 * yet (FLAG-15) — kept in local draft state so the editor matches the design. */
function OptionSection({
  title,
  hint,
  addLabel,
  namePlaceholder,
  options,
  onChange,
}: {
  title: string
  hint: string
  addLabel: string
  namePlaceholder: string
  options: DishOption[]
  onChange: (next: DishOption[]) => void
}) {
  const patch = (id: string, p: Partial<DishOption>) =>
    onChange(options.map((o) => (o.id === id ? { ...o, ...p } : o)))
  const remove = (id: string) => onChange(options.filter((o) => o.id !== id))
  const add = () => onChange([...options, emptyOption()])

  return (
    <Stack gap={3}>
      <Stack gap={1}>
        <Text size="base" weight="medium">
          {title}
        </Text>
        <Text size="body-sm" tone="text-muted">
          {hint}
        </Text>
      </Stack>

      {options.length > 0 ? (
        <Stack gap={2}>
          <Row gap={3} align="center">
            <Box style={{ flex: 1 }}>
              <Text size="xs" weight="medium" tone="text-muted">
                NAME
              </Text>
            </Box>
            <Box style={{ width: 160 }}>
              <Text size="xs" weight="medium" tone="text-muted">
                PRICE
              </Text>
            </Box>
            <Box style={{ width: 32 }} />
          </Row>
          {options.map((o) => (
            <Row key={o.id} gap={3} align="center">
              <Box style={{ flex: 1, minWidth: 0 }}>
                <Input
                  value={o.name}
                  onChange={(e) => patch(o.id, { name: e.target.value })}
                  placeholder={namePlaceholder}
                  aria-label={`${title} name`}
                />
              </Box>
              <Box style={{ width: 160 }}>
                <Input
                  value={o.price}
                  onChange={(e) => patch(o.id, { price: e.target.value })}
                  inputMode="decimal"
                  placeholder="₦ 0.00"
                  aria-label={`${title} price`}
                />
              </Box>
              <Box
                as="button"
                onClick={() => remove(o.id)}
                aria-label={`Remove ${title.toLowerCase()}`}
                style={{
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 8,
                  color: 'var(--color-text-muted)',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </Box>
            </Row>
          ))}
        </Stack>
      ) : null}

      <Box>
        <Button variant="secondary" size="sm" onClick={add} leftIcon={<Plus size={16} />}>
          {addLabel}
        </Button>
      </Box>
    </Stack>
  )
}
