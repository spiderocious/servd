import { useState } from 'react'
import { useImageUpload } from '@servd/api'
import {
  Button,
  Drawer,
  FormField,
  Grid,
  Input,
  PhotoTile,
  Row,
  Select,
  Stack,
  Switch,
  Text,
  Textarea,
} from '@servd/ui'
import type { MenuCategory, MenuItemView } from '../types/menu'

interface ItemEditDrawerProps {
  item: MenuItemView
  categories: MenuCategory[]
  saving: boolean
  /** Receives only the fields the form owns; the caller merges them into the full PATCH body. */
  onSave: (patch: Partial<MenuItemView>) => void
  onClose: () => void
}

/** Minor units → the major-unit string shown in the price field ("5500" kobo-less NGN → "55"). */
function minorToMajor(minor: number | string): string {
  const n = Number(minor) / 100
  return Number.isFinite(n) ? String(n) : ''
}

/**
 * Edit an existing dish: photo (crop → upload), name, category, price, prep time, description and the
 * available toggle. Variations / add-ons are NOT edited here — a dish priced by a variation set keeps
 * its sets untouched and its price field is read-only. The backend replaces the whole item on PATCH, so
 * the caller (`useUpdateItem`) rebuilds the full body from the current view merged with this patch.
 */
export function ItemEditDrawer({ item, categories, saving, onSave, onClose }: Readonly<ItemEditDrawerProps>) {
  const photo = useImageUpload('menu-photo')
  const [photoUrl, setPhotoUrl] = useState<string | null>(item.photoUrl)
  const [uploading, setUploading] = useState(false)
  const [name, setName] = useState(item.name)
  const [categoryId, setCategoryId] = useState(item.categoryId)
  const [price, setPrice] = useState(item.basePrice ? minorToMajor(item.basePrice.amount) : '')
  const [prep, setPrep] = useState(item.prepMinutes ? String(item.prepMinutes) : '')
  const [description, setDescription] = useState(item.description ?? '')
  const [available, setAvailable] = useState(item.status === 'available')
  const [errors, setErrors] = useState<{ name?: string; price?: string }>({})

  const pricedByVariations = item.basePrice === null
  const canToggleAvailability = item.status !== 'hidden'

  async function onPhoto(file: File) {
    setUploading(true)
    const url = await photo.upload(file)
    if (url) setPhotoUrl(url)
    setUploading(false)
  }

  function submit() {
    const next: { name?: string; price?: string } = {}
    if (!name.trim()) next.name = 'Give the dish a name.'
    const minor = Math.round(Number(price.replace(/,/g, '')) * 100)
    if (!pricedByVariations && !(Number.isFinite(minor) && minor > 0)) next.price = 'Enter a price above 0.'
    setErrors(next)
    if (next.name || next.price) return

    const prepMinutes = Number.parseInt(prep, 10)
    onSave({
      name: name.trim(),
      categoryId,
      description: description.trim() || null,
      photoUrl,
      prepMinutes: Number.isFinite(prepMinutes) && prepMinutes > 0 ? prepMinutes : null,
      status: canToggleAvailability ? (available ? 'available' : 'sold_out') : item.status,
      ...(item.basePrice ? { basePrice: { ...item.basePrice, amount: minor } } : {}),
    })
  }

  return (
    <Drawer open onClose={onClose} title="Edit dish">
      <Stack gap={5}>
        <PhotoTile
          value={photoUrl}
          uploading={uploading}
          error={photo.errorMessage}
          alt={name || 'dish'}
          cropperTitle="Adjust the dish photo"
          onFile={onPhoto}
          onRemove={() => setPhotoUrl(null)}
        />

        <FormField label="Item name" htmlFor="edit-name" error={errors.name} required>
          <Input id="edit-name" value={name} onChange={(e) => setName(e.target.value)} />
        </FormField>

        <FormField label="Category" htmlFor="edit-category">
          <Select id="edit-category" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </FormField>

        <Grid cols={{ base: 1, md: 2 }} gap={4}>
          <FormField
            label="Price"
            htmlFor="edit-price"
            error={errors.price}
            hint={pricedByVariations ? 'Priced by its variations.' : undefined}
          >
            <Input
              id="edit-price"
              inputMode="decimal"
              value={price}
              disabled={pricedByVariations}
              onChange={(e) => setPrice(e.target.value)}
              placeholder={pricedByVariations ? 'Per variation' : '0'}
            />
          </FormField>
          <FormField label="Prep time (minutes)" htmlFor="edit-prep">
            <Input
              id="edit-prep"
              type="number"
              min={1}
              value={prep}
              onChange={(e) => setPrep(e.target.value)}
              placeholder="15"
            />
          </FormField>
        </Grid>

        <FormField label="Description" htmlFor="edit-description">
          <Textarea
            id="edit-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What’s in it, how it’s served…"
          />
        </FormField>

        {canToggleAvailability ? (
          <Row justify="between" align="center">
            <Text size="base" weight="medium">
              Available to order
            </Text>
            <Switch checked={available} onCheckedChange={setAvailable} aria-label="Available to order" />
          </Row>
        ) : null}

        <Row gap={2}>
          <Button variant="primary" onClick={submit} loading={saving} disabled={uploading}>
            Save changes
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </Row>
      </Stack>
    </Drawer>
  )
}
