import { useState } from 'react'
import { ErrorBoundary } from './error-boundary'
import { Button } from '../../primitives/button'
import { Box } from '../../primitives/layout/box'
import { Stack } from '../../primitives/layout/stack'
import { Text } from '../../primitives/text'
import type { StoryModule } from '../../_preview/story-types'

/** A child that throws on render once `boom` is set — toggled by the button, so the boundary catches it. */
function Bomb({ boom }: { boom: boolean }) {
  if (boom) throw new Error('Simulated render crash from <Bomb />')
  return <Text tone="text-muted">I render fine until you press the button.</Text>
}

function Demo({ custom }: { custom?: boolean }) {
  const [boom, setBoom] = useState(false)
  // `key` on the boundary lets the "reset" path remount the child after we clear the flag.
  return (
    <Stack gap={3}>
      <Button variant="secondary" onClick={() => setBoom(true)}>
        Trigger a render error
      </Button>
      <Box border="border" radius="card" bg="panel" style={{ padding: 16, minHeight: 160 }}>
        {custom ? (
          <ErrorBoundary
            fallback={(error, reset) => (
              <Stack gap={2} align="center">
                <Text weight="semibold">Custom fallback</Text>
                <Text size="sm" tone="text-muted">
                  {error.message}
                </Text>
                <Button
                  onClick={() => {
                    setBoom(false)
                    reset()
                  }}
                >
                  Reset
                </Button>
              </Stack>
            )}
          >
            <Bomb boom={boom} />
          </ErrorBoundary>
        ) : (
          <ErrorBoundary>
            <Bomb boom={boom} />
          </ErrorBoundary>
        )}
      </Box>
    </Stack>
  )
}

const story: StoryModule = {
  name: 'ErrorBoundary',
  states: [
    { label: 'Default (full-page fallback)', render: () => <Demo /> },
    { label: 'Custom fallback + reset', render: () => <Demo custom /> },
  ],
}

export default story
