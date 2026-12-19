import { Responsive, useBreakpoint } from './responsive'
import { Box } from '../box/box'
import type { StoryModule } from '../../../_preview/story-types'

function BreakpointReadout() {
  const bp = useBreakpoint()
  return (
    <Box maxW="sm" p={4} radius="card" border="border" bg="panel">
      <p className="text-sm text-text">
        Current breakpoint: <span className="font-medium text-brand">{bp}</span>
      </p>
      <p className="mt-[4px] text-sm text-text-muted">Resize the window to see it change (md=768, lg=1024).</p>
    </Box>
  )
}

function SwitchDemo() {
  return (
    <Box maxW="sm">
      <Responsive
        mobile={
          <Box p={4} radius="card" bg="brand-muted">
            <p className="text-sm font-medium text-brand">📱 Mobile tree (below 768px)</p>
          </Box>
        }
        desktop={
          <Box p={4} radius="card" border="border" bg="panel">
            <p className="text-sm font-medium text-text">🖥️ Desktop tree (768px and up)</p>
          </Box>
        }
      />
    </Box>
  )
}

const story: StoryModule = {
  name: 'Responsive',
  states: [
    { label: 'useBreakpoint() readout (resize to update)', render: () => <BreakpointReadout /> },
    { label: '<Responsive mobile / desktop> switch (resize to swap)', render: () => <SwitchDemo /> },
  ],
}

export default story
