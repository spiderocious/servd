import { useState } from 'react'
import { ApiError, resolveError } from '@servd/core'
import { BulkActionBar, ConfirmDialog, useToast } from '@servd/ui'
import type { BulkAction } from '@servd/ui'
import { PauseCircle, PlayCircle, Trash2 } from '@icons'
import type { MenuGroup } from '../../menu-group/types/menu'
import { useBulkGroups } from '../api/use-bulk-groups'
import type { GroupBulkAction } from '../api/use-bulk-groups'

export interface MenuBulkActionsProps {
  groups: ReadonlyArray<MenuGroup>
  selected: ReadonlySet<string>
  onSelectionChange: (next: Set<string>) => void
}

const plural = (n: number) => `${n} menu${n === 1 ? '' : 's'}`

/**
 * The batch actions for the Menus list: Turn on · Turn off · Delete, through one
 * `POST /owner/menu-group-bulk`. Menus that fail stay selected. Duplicating a whole menu (categories,
 * dishes, sizes, add-ons) is a feature of its own and is not offered here.
 */
export function MenuBulkActions({ groups, selected, onSelectionChange }: Readonly<MenuBulkActionsProps>) {
  const { toast } = useToast()
  const bulk = useBulkGroups()
  const [confirmDelete, setConfirmDelete] = useState(false)

  const chosen = groups.filter((g) => selected.has(g.id))
  const allLive = chosen.length > 0 && chosen.every((g) => g.live)
  const noneLive = chosen.every((g) => !g.live)

  function run(action: GroupBulkAction, done: string) {
    bulk.mutate(
      { action, ids: [...selected] },
      {
        onSuccess: ({ succeeded, failed, results }) => {
          setConfirmDelete(false)
          if (failed === 0) {
            toast(`${done} (${plural(succeeded)})`, 'success')
            onSelectionChange(new Set())
          } else {
            toast(`${succeeded} done, ${failed} couldn’t be updated. The failed ones are still selected.`, 'error')
            onSelectionChange(new Set(results.filter((r) => !r.ok).map((r) => r.id)))
          }
        },
        onError: (e) =>
          toast(e instanceof ApiError ? resolveError(e).message : 'Could not update the menus.', 'error'),
      },
    )
  }

  const actions: BulkAction[] = [
    { label: 'Turn on', icon: <PlayCircle size={16} />, disabled: bulk.isPending || allLive, onSelect: () => run('publish', 'Turned on') },
    { label: 'Turn off', icon: <PauseCircle size={16} />, disabled: bulk.isPending || noneLive, onSelect: () => run('unpublish', 'Turned off') },
    { label: 'Delete', icon: <Trash2 size={16} />, destructive: true, disabled: bulk.isPending, onSelect: () => setConfirmDelete(true) },
  ]

  return (
    <>
      <BulkActionBar count={selected.size} actions={actions} onClear={() => onSelectionChange(new Set())} />
      <ConfirmDialog
        open={confirmDelete}
        title={`Delete ${plural(selected.size)}?`}
        description={`This removes ${plural(selected.size)} with all ${selected.size === 1 ? 'its' : 'their'} categories and dishes. Tables showing ${selected.size === 1 ? 'it' : 'them'} stop showing ${selected.size === 1 ? 'it' : 'them'}. This can’t be undone.`}
        confirmLabel={`Delete ${plural(selected.size)}`}
        danger
        loading={bulk.isPending}
        onConfirm={() => run('delete', 'Deleted')}
        onCancel={() => setConfirmDelete(false)}
      />
    </>
  )
}
