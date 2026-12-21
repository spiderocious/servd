import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { ApiError } from '@servd/core'
import { shuffleSlug } from '../helpers/slug'
import type { OwnerTable, TableInput } from '../types/tables'
import { checkSlug, tablesKeys } from './use-tables'

/** The backend's code for "that table link is already taken" (SV-TBL-ERR-0022). */
const SLUG_TAKEN = 'SV-TBL-ERR-0022'

export interface NewTablePayload {
  /** The table to create. `input.slug` is the SUGGESTED link; a free one is picked before creating. */
  input: TableInput
  /** Menu groups the table should show; empty = leave at the default (all). */
  menuGroupIds: string[]
  /** "Accept orders from this table" — off creates the table and pauses it. */
  acceptOrders: boolean
}

export interface NewTableResult {
  table: OwnerTable
  /** Steps after the table itself was created that failed (the table exists; the owner is told). */
  warnings: string[]
}

/** Find a free link: the suggestion if it's available, else a few shuffled variants, else none. */
async function pickFreeSlug(suggested: string): Promise<string> {
  if (!suggested) return ''
  const candidates = [suggested, shuffleSlug(suggested), shuffleSlug(suggested), shuffleSlug(suggested)]
  for (const candidate of candidates) {
    try {
      if ((await checkSlug(candidate)).available) return candidate
    } catch {
      return '' // availability can't be checked right now — create without a custom link; it can be added later
    }
  }
  return ''
}

/**
 * Creating a table is several calls, in order: pick a free table link → create the table (with its QR
 * style + guest-name gate) → pin its menu groups → pause it when "accept orders" is off. The table itself is
 * the only step that can fail the flow; the follow-ups degrade to `warnings` so an owner never loses a table
 * that was successfully created.
 */
export function useCreateTableFlow() {
  const qc = useQueryClient()
  return useMutation<NewTableResult, unknown, NewTablePayload>({
    mutationFn: async ({ input, menuGroupIds, acceptOrders }) => {
      const slug = await pickFreeSlug(input.slug ?? '')
      let table: OwnerTable
      try {
        table = await apiClient.post<OwnerTable>(EP.OWNER_TABLES, { ...input, slug: slug || null })
      } catch (err) {
        // Someone took the link between the check and the create — retry once without a custom link.
        if (slug && err instanceof ApiError && err.code === SLUG_TAKEN) {
          table = await apiClient.post<OwnerTable>(EP.OWNER_TABLES, { ...input, slug: null })
        } else {
          throw err
        }
      }
      const warnings: string[] = []
      if (menuGroupIds.length > 0) {
        try {
          await apiClient.patch(EP.OWNER_TABLE_MENU_GROUPS(table.id), { menuGroupIds })
        } catch {
          warnings.push('The table was created, but its menu groups couldn’t be saved. Set them from the table’s page.')
        }
      }
      if (!acceptOrders) {
        try {
          table = await apiClient.post<OwnerTable>(EP.OWNER_TABLE_PAUSE(table.id), {})
        } catch {
          warnings.push('The table was created, but ordering couldn’t be paused. Pause it from the table’s page.')
        }
      }
      return { table, warnings }
    },
    onSuccess: () => void qc.invalidateQueries({ queryKey: tablesKeys.tablesPrefix() }),
  })
}
