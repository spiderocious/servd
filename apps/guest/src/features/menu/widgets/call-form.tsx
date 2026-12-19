import { useState } from 'react'
import { Box, Button, Drawer, Row, Stack, Text, Textarea } from '@servd/ui'
import type { CallReasonView } from '../../../data/types'

/**
 * The "Call a waiter" form (Browse overlay): pick a reason, optionally add a note, send. A bottom sheet
 * on phone / right drawer on desktop. App-local, zero-Tailwind. Ported from the old `menu-overlays.tsx`
 * CallWaiterSheet/Modal.
 */
export function CallForm({
  reasons,
  error,
  isDesktop,
  onClose,
  onSubmit,
}: Readonly<{
  reasons: CallReasonView[]
  error: string | null
  isDesktop: boolean
  onClose: () => void
  onSubmit: (reasonId: string | null, note: string) => void
}>) {
  const [reasonId, setReasonId] = useState<string | null>(null)
  const [note, setNote] = useState('')

  return (
    <Drawer open direction={isDesktop ? 'right' : 'bottom'} size="md" title="Call a waiter" onClose={onClose}>
      <Stack gap={4}>
        <Text size="body-sm" tone="text-muted">
          What do you need? A waiter will come to your table.
        </Text>

        <Stack gap={2}>
          {reasons.map((r) => {
            const selected = r.id === reasonId
            return (
              <Box
                key={r.id}
                as="button"
                onClick={() => setReasonId(selected ? null : r.id)}
                aria-checked={selected}
                radius="input"
                bg={selected ? 'badge-bg' : undefined}
                border={selected ? undefined : 'border'}
                px={4}
                py={3}
                style={{ textAlign: 'left' }}
              >
                <Text size="sm" weight="medium" tone={selected ? 'text-link' : 'text'}>
                  {r.label}
                </Text>
              </Box>
            )
          })}
        </Stack>

        <Textarea
          value={note}
          maxLength={200}
          rows={2}
          placeholder="Add a note (optional)"
          onChange={(e) => setNote(e.target.value)}
          aria-label="Add a note for the waiter"
        />

        {error && (
          <Text size="body-sm" tone="text-danger">
            {error}
          </Text>
        )}

        <Row gap={2} justify="end">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="md" onClick={() => onSubmit(reasonId, note)}>
            Call waiter
          </Button>
        </Row>
      </Stack>
    </Drawer>
  )
}
