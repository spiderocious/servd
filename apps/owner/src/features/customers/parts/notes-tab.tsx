import { useMemo } from 'react'
import { Repeat } from 'meemaw'
import { Box, EmptyState, QueryState, Stack, Text } from '@servd/ui'
import { FileText } from '@icons'
import { useCustomerNotes } from '../api/use-customers'
import type { NoteRow } from '../types/customers'
import { formatWhenTime } from '../helpers/format-when'

/** One distinct "Note for kitchen" the guest repeated, with the orders it was left on. */
interface NoteGroup {
  note: string
  orders: NoteRow[]
}

/** Group the per-order notes by their text, newest order first within each group. */
function groupNotes(notes: NoteRow[]): NoteGroup[] {
  const byText = new Map<string, NoteRow[]>()
  for (const n of notes) {
    const key = n.note.trim()
    const arr = byText.get(key)
    if (arr) arr.push(n)
    else byText.set(key, [n])
  }
  return Array.from(byText.entries()).map(([note, orders]) => ({ note, orders }))
}

/**
 * Detail tab · Notes (Figma 6329:118997): the guest's "Note for kitchen" text across orders, grouped
 * by distinct note — each block shows "LEFT ON N ORDERS", the note, and the orders it appeared on.
 */
export function NotesTab({ phone }: Readonly<{ phone: string }>) {
  const query = useCustomerNotes(phone, true)
  const groups = useMemo(() => groupNotes(query.data ?? []), [query.data])

  return (
    <QueryState
      query={query}
      skeleton={<Box p={6} radius="card" border="border" />}
      empty={
        <EmptyState
          variant="bare"
          icon={<FileText size={20} />}
          title="No notes yet"
          message="Notes come from what the guest types in “Note for kitchen” when they order."
        />
      }
      isEmpty={(data) => data.length === 0}
    >
      {() => (
        <Stack gap={4}>
          <Repeat each={groups}>
            {(g: NoteGroup) => (
              <Box key={g.note} p={5} radius="card" border="border">
                <Stack gap={3}>
                  <Text size="xs" tone="text-muted">
                    LEFT ON {g.orders.length} ORDER{g.orders.length === 1 ? '' : 'S'}
                  </Text>
                  <Text size="lg" weight="medium">
                    “{g.note}”
                  </Text>
                  <Stack gap={1}>
                    <Repeat each={g.orders}>
                      {(n: NoteRow) => (
                        <Text key={n.ref} tone="text-muted" size="sm">
                          {n.ref} · {formatWhenTime(n.placedAt)}
                          {n.tableLabel ? ` · ${n.tableLabel}` : ''}
                        </Text>
                      )}
                    </Repeat>
                  </Stack>
                </Stack>
              </Box>
            )}
          </Repeat>
          <Text tone="text-muted" size="sm">
            Notes come from what the guest types in “Note for kitchen” when they order.
          </Text>
        </Stack>
      )}
    </QueryState>
  )
}
