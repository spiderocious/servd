import { Box, Button, Divider, Flex, Modal, Row, Stack, Text } from '@servd/ui'
import { Clock } from '@icons'
import { Fragment } from 'react'

export interface NeedsCheckItem {
  key: string
  name: string
  /** Plain-words reason the dish still needs a look. */
  reason: string
}

export interface NeedsCheckDialogProps {
  open: boolean
  items: ReadonlyArray<NeedsCheckItem>
  publishing: boolean
  onPublishAnyway: () => void
  /** Close and go back to the flagged dishes. */
  onCheck: () => void
}

/**
 * "N dishes still need a quick check" (Figma 6060:31083): shown when the owner presses Publish while dishes
 * with a flag are still included. Lists them with why, then "Publish anyway" or "Check N dishes".
 */
export function NeedsCheckDialog({ open, items, publishing, onPublishAnyway, onCheck }: Readonly<NeedsCheckDialogProps>) {
  const n = items.length
  return (
    <Modal open={open} onClose={onCheck} bare width={500}>
      <Stack gap={4} style={{ padding: 4 }}>
        <Stack gap={2}>
          <Text as="h2" weight="semibold" style={{ fontSize: 20, lineHeight: '26px', letterSpacing: 'normal' }}>
            {n === 1 ? '1 dish still needs a quick check' : `${n} dishes still need a quick check`}
          </Text>
          <Text tone="text-muted" style={{ fontSize: 14, lineHeight: '20px', letterSpacing: 'normal' }}>
            We weren’t sure about {n === 1 ? 'this one' : 'these'}. If you publish now, guests see {n === 1 ? 'it' : 'them'} exactly as {n === 1 ? 'it is' : 'they are'} below.
          </Text>
        </Stack>
        <Box border="border" radius="card" style={{ maxHeight: 240, overflowY: 'auto' }}>
          <Stack>
            {items.map((it, i) => (
              <Fragment key={it.key}>
                {i > 0 ? <Divider /> : null}
                <Row gap={3} style={{ padding: '12px 16px' }}>
                  <span style={{ display: 'flex', color: 'var(--color-warning)' }}>
                    <Clock size={18} />
                  </span>
                  <Stack style={{ minWidth: 0 }}>
                    <Text size="sm" weight="semibold" truncate>
                      {it.name}
                    </Text>
                    <Text size="body-sm" tone="text-muted">
                      {it.reason}
                    </Text>
                  </Stack>
                </Row>
              </Fragment>
            ))}
          </Stack>
        </Box>
        <Flex justify="end" wrap style={{ gap: 8 }}>
          <Button variant="secondary" size="lg" onClick={onPublishAnyway} loading={publishing}>
            Publish anyway
          </Button>
          <Button variant="primary" size="lg" onClick={onCheck}>
            {n === 1 ? 'Check 1 dish' : `Check ${n} dishes`}
          </Button>
        </Flex>
      </Stack>
    </Modal>
  )
}
