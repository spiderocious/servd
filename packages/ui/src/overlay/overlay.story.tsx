import { useState } from 'react'
import { Overlay } from './overlay-service'
import { OverlayHost } from './overlay-host'
import { Button } from '../primitives/button/button'
import { Stack } from '../primitives/layout/stack/stack'
import { Row } from '../primitives/layout/row/row'
import { Box } from '../primitives/layout/box/box'
import type { StoryModule } from '../_preview/story-types'

function Demo() {
  const [log, setLog] = useState<string[]>([])
  const note = (line: string) => setLog((prev) => [line, ...prev].slice(0, 6))

  return (
    <Box maxW="md">
      <Stack gap={3}>
        <Row gap={2}>
          <Button
            variant="danger"
            weight="medium"
            onClick={async () => {
              const ok = await Overlay.confirm({
                title: 'Cancel this call?',
                message: 'The waiter will stop heading to the table.',
                confirmLabel: 'Cancel call',
                destructive: true,
              })
              note(ok ? 'confirm → true (confirmed)' : 'confirm → false (dismissed)')
            }}
          >
            Destructive confirm
          </Button>

          <Button
            variant="secondary"
            weight="medium"
            onClick={() => {
              Overlay.open(
                (dismiss) => (
                  <Box p={4}>
                    <Stack gap={3}>
                      <p className="text-sm text-text-muted">
                        A custom sheet rendered by <code>Overlay.open</code>. It closes itself with its own{' '}
                        <code>dismiss</code>.
                      </p>
                      <Button fullWidth onClick={dismiss}>
                        Done
                      </Button>
                    </Stack>
                  </Box>
                ),
                { title: 'Custom sheet', surface: 'drawer', side: 'bottom' },
              )
            }}
          >
            Open self-dismissing sheet
          </Button>

          <Button
            variant="ghost"
            onClick={async () => {
              // Stack: open a sheet, then raise a confirm on top of it.
              Overlay.open(
                (dismiss) => (
                  <Box p={4}>
                    <Stack gap={3}>
                      <p className="text-sm text-text-muted">
                        Base sheet. Press <kbd>Esc</kbd> once — only the confirm on top closes first.
                      </p>
                      <Button
                        variant="danger"
                        onClick={async () => {
                          const ok = await Overlay.confirm({
                            title: 'Confirm on top of the sheet?',
                            destructive: true,
                          })
                          note(`stacked confirm → ${ok}`)
                        }}
                      >
                        Raise confirm on top
                      </Button>
                      <Button variant="secondary" onClick={dismiss}>
                        Close base sheet
                      </Button>
                    </Stack>
                  </Box>
                ),
                { title: 'Stacked base', surface: 'modal' },
              )
            }}
          >
            Stacked overlays
          </Button>
        </Row>

        <Button variant="secondary" size="sm" onClick={() => Overlay.dismissAll()}>
          dismissAll()
        </Button>

        <Box p={3} className="rounded-card border border-border bg-page">
          <p className="mb-1 text-[12px] font-medium uppercase tracking-wide text-text-muted">Result log</p>
          {log.length === 0 ? (
            <p className="text-sm text-text-disabled">No results yet — try the buttons.</p>
          ) : (
            <Stack gap={1}>
              {log.map((l, i) => (
                <p key={i} className="font-mono text-[13px] text-text">
                  {l}
                </p>
              ))}
            </Stack>
          )}
        </Box>
      </Stack>

      {/* In a real app this is mounted once at the app root; here the story hosts it. */}
      <OverlayHost />
    </Box>
  )
}

const story: StoryModule = {
  name: 'Overlay',
  states: [{ label: 'confirm / open / stacked / dismissAll (interactive)', render: () => <Demo /> }],
}

export default story
