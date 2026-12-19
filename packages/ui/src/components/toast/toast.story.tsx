import { Toast } from './toast'
import { ToastProvider, useToast } from './toast-provider'
import { Button } from '../../primitives/button/button'
import { Stack } from '../../primitives/layout/stack/stack'
import { Box } from '../../primitives/layout/box/box'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

function LiveDemo() {
  const { toast } = useToast()
  return (
    <Row gap="2xs">
      <Button variant="secondary" onClick={() => toast('Saved your changes', 'success')}>
        Success
      </Button>
      <Button variant="secondary" onClick={() => toast('Something went wrong', 'error')}>
        Error
      </Button>
      <Button variant="secondary" onClick={() => toast('Heads up — menu synced', 'info')}>
        Info
      </Button>
    </Row>
  )
}

const story: StoryModule = {
  name: 'Toast',
  states: [
    {
      label: 'all variants (static)',
      render: () => (
        <Box maxW="sm">
          <Stack gap="2xs">
            <Toast type="success" message="Saved your changes" onDismiss={() => {}} />
            <Toast type="error" message="Something went wrong" onDismiss={() => {}} />
            <Toast type="info" message="Heads up — menu synced" onDismiss={() => {}} />
            <Toast
              type="info"
              message="Table 4 needs attention"
              action={{ label: 'View', onClick: () => {} }}
              onDismiss={() => {}}
            />
          </Stack>
        </Box>
      ),
    },
    {
      label: 'provider + useToast (interactive)',
      render: () => (
        <ToastProvider>
          <LiveDemo />
        </ToastProvider>
      ),
    },
  ],
}

export default story
