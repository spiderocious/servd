import { useState } from 'react'
import { Button, FormField, Modal, Row, Select, Stack } from '@servd/ui'
import type { MenuCategory } from '../types/menu'

export interface MoveCategoryDialogProps {
  open: boolean
  /** How many dishes will move (1 from a row's ⋮, N from the bulk bar). */
  count: number
  categories: ReadonlyArray<MenuCategory>
  /** Pre-selected category (the dish's own one for a single move); defaults to the first category. */
  initialCategoryId?: string
  busy: boolean
  onClose: () => void
  onMove: (categoryId: string) => void
}

const plural = (n: number) => `${n} dish${n === 1 ? '' : 'es'}`

/**
 * "Move to category…" — one picker instead of a "Move to X" row per category (a 13-category menu turned
 * the row ⋮ into a 17-item list that ran off the screen). Same Modal + Select pattern as Tables' bulk
 * "Move to area". Used for a single dish and for a bulk selection.
 */
export function MoveCategoryDialog({
  open,
  count,
  categories,
  initialCategoryId,
  busy,
  onClose,
  onMove,
}: Readonly<MoveCategoryDialogProps>) {
  return (
    <Modal open={open} onClose={onClose} title={`Move ${plural(count)} to a category`}>
      {open ? (
        // Remount per open so the picker starts from the dish's current category each time.
        <MoveCategoryForm
          categories={categories}
          initialCategoryId={initialCategoryId ?? categories[0]?.id ?? ''}
          count={count}
          busy={busy}
          onClose={onClose}
          onMove={onMove}
        />
      ) : null}
    </Modal>
  )
}

interface MoveCategoryFormProps {
  categories: ReadonlyArray<MenuCategory>
  initialCategoryId: string
  count: number
  busy: boolean
  onClose: () => void
  onMove: (categoryId: string) => void
}

function MoveCategoryForm({ categories, initialCategoryId, count, busy, onClose, onMove }: Readonly<MoveCategoryFormProps>) {
  const [categoryId, setCategoryId] = useState(initialCategoryId)
  return (
    <Stack gap={4}>
      <FormField label="Category" htmlFor="move-category">
        <Select id="move-category" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
      </FormField>
      <Row gap={2} justify="end">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" loading={busy} disabled={!categoryId} onClick={() => onMove(categoryId)}>
          Move {plural(count)}
        </Button>
      </Row>
    </Stack>
  )
}
