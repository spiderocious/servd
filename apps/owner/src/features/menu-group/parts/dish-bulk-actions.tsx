import { useState } from 'react'
import { ApiError, resolveError } from '@servd/core'
import { BulkActionBar, ConfirmDialog, useToast } from '@servd/ui'
import type { BulkAction } from '@servd/ui'
import { ArrowRight, CheckCircle2, Copy, Eye, EyeOff, Trash2, XCircle } from '@icons'
import { useBulkItems } from '../api/use-bulk-items'
import type { ItemBulkRequest } from '../api/use-bulk-items'
import type { MenuCategory, MenuItemView } from '../types/menu'
import { MoveCategoryDialog } from '../widgets/move-category-dialog'

export interface DishBulkActionsProps {
  groupId: string
  /** The dishes on screen (to label the status actions for the current selection). */
  items: ReadonlyArray<MenuItemView>
  categories: ReadonlyArray<MenuCategory>
  selected: ReadonlySet<string>
  onSelectionChange: (next: Set<string>) => void
  /** A single dish's "Move to category…" from its row ⋮ (null when not moving one). */
  moveOne: MenuItemView | null
  onMoveOneClose: () => void
}

const plural = (n: number) => `${n} dish${n === 1 ? '' : 'es'}`

/**
 * The batch actions for "All items": the floating `BulkActionBar` (Duplicate · Mark sold out/available ·
 * Hide/Show · Move to… · Delete), the delete confirm and the move-to-category picker. Everything runs
 * through one `POST /owner/item-bulk`; dishes that fail stay selected so the owner can retry just those.
 * The single-row "Move to category…" reuses the same picker + endpoint with one id.
 */
export function DishBulkActions({
  groupId,
  items,
  categories,
  selected,
  onSelectionChange,
  moveOne,
  onMoveOneClose,
}: Readonly<DishBulkActionsProps>) {
  const { toast } = useToast()
  const bulk = useBulkItems(groupId)
  const [dialog, setDialog] = useState<'move' | 'delete' | null>(null)

  const chosen = items.filter((i) => selected.has(i.id))
  const allSoldOut = chosen.length > 0 && chosen.every((i) => i.status === 'sold_out')
  const allHidden = chosen.length > 0 && chosen.every((i) => i.status === 'hidden')

  function run(req: ItemBulkRequest, done: string, after?: () => void) {
    bulk.mutate(req, {
      onSuccess: ({ succeeded, failed, results }) => {
        setDialog(null)
        after?.()
        if (failed === 0) {
          toast(`${done} (${plural(succeeded)})`, 'success')
          onSelectionChange(new Set())
        } else {
          toast(`${succeeded} done, ${failed} couldn’t be updated. The failed ones are still selected.`, 'error')
          onSelectionChange(new Set(results.filter((r) => !r.ok).map((r) => r.id)))
        }
      },
      onError: (e) =>
        toast(e instanceof ApiError ? resolveError(e).message : 'Could not update the dishes.', 'error'),
    })
  }

  const ids = [...selected]
  const actions: BulkAction[] = [
    { label: 'Duplicate', icon: <Copy size={16} />, onSelect: () => run({ action: 'duplicate', ids }, 'Duplicated') },
    allSoldOut
      ? { label: 'Mark available', icon: <CheckCircle2 size={16} />, onSelect: () => run({ action: 'status', ids, payload: { status: 'available' } }, 'Marked available') }
      : { label: 'Mark sold out', icon: <XCircle size={16} />, onSelect: () => run({ action: 'status', ids, payload: { status: 'sold_out' } }, 'Marked sold out') },
    allHidden
      ? { label: 'Show on guest menu', icon: <Eye size={16} />, onSelect: () => run({ action: 'status', ids, payload: { status: 'available' } }, 'Shown on the guest menu') }
      : { label: 'Hide from guest menu', icon: <EyeOff size={16} />, onSelect: () => run({ action: 'status', ids, payload: { status: 'hidden' } }, 'Hidden from the guest menu') },
    { label: 'Move to…', icon: <ArrowRight size={16} />, onSelect: () => setDialog('move') },
    { label: 'Delete', icon: <Trash2 size={16} />, destructive: true, onSelect: () => setDialog('delete') },
  ].map((a) => ({ ...a, disabled: bulk.isPending }))

  const moving = moveOne ? [moveOne.id] : ids

  return (
    <>
      <BulkActionBar count={selected.size} actions={actions} onClear={() => onSelectionChange(new Set())} />
      <ConfirmDialog
        open={dialog === 'delete'}
        title={`Delete ${plural(selected.size)}?`}
        description={`This removes ${plural(selected.size)} from this menu. Guests stop seeing ${selected.size === 1 ? 'it' : 'them'} straight away. This can’t be undone.`}
        confirmLabel={`Delete ${plural(selected.size)}`}
        danger
        loading={bulk.isPending}
        onConfirm={() => run({ action: 'delete', ids }, 'Deleted')}
        onCancel={() => setDialog(null)}
      />
      <MoveCategoryDialog
        open={dialog === 'move' || moveOne !== null}
        count={moving.length}
        categories={categories}
        {...(moveOne ? { initialCategoryId: moveOne.categoryId } : {})}
        busy={bulk.isPending}
        onClose={() => {
          setDialog(null)
          onMoveOneClose()
        }}
        onMove={(categoryId) => {
          const name = categories.find((c) => c.id === categoryId)?.name ?? 'the category'
          if (moveOne) {
            // A single row's move must not touch (or clear) the bulk selection.
            bulk.mutate(
              { action: 'move-category', ids: [moveOne.id], payload: { categoryId } },
              {
                onSuccess: ({ failed, results }) => {
                  onMoveOneClose()
                  if (failed === 0) toast(`${moveOne.name} moved to ${name}`, 'success')
                  else toast(results[0]?.message ?? 'Could not move the dish.', 'error')
                },
                onError: (e) =>
                  toast(e instanceof ApiError ? resolveError(e).message : 'Could not move the dish.', 'error'),
              },
            )
            return
          }
          run({ action: 'move-category', ids, payload: { categoryId } }, `Moved to ${name}`)
        }}
      />
    </>
  )
}
