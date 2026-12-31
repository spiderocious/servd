import { Repeat, Show } from 'meemaw'
import { Box, EmptyState, QueryState, Stack, Text } from '@servd/ui'
import { FileText } from '@icons'
import { useCustomerNotes } from '../api/use-customers'
import type { NoteRow } from '../types/customers'
import { formatWhenTime } from '../helpers/format-when'

/** Detail tab · Notes (Figma 6329:118997): the guest's "Note for kitchen" text across orders. */
export function NotesTab({ phone }: Readonly<{ phone: string }>) {
  const query = useCustomerNotes(phone, true)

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
      {(notes: NoteRow[]) => (
        <Stack gap={4}>
          <Box p={5} radius="card" border="border">
            <Stack gap={3}>
              <Text size="xs" tone="text-muted">
                LEFT ON {notes.length} ORDER{notes.length === 1 ? '' : 'S'}
              </Text>
              <Show when={notes.length > 0}>
                <Text size="lg" weight="medium">
                  “{notes[0]?.note}”
                </Text>
              </Show>
              <Stack gap={1}>
                <Repeat each={notes}>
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
          <Text tone="text-muted" size="sm">
            Notes come from what the guest types in “Note for kitchen” when they order.
          </Text>
        </Stack>
      )}
    </QueryState>
  )
}
