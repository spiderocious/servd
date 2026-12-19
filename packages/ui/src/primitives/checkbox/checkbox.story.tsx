import { Checkbox } from './checkbox'
import { Stack } from '../layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'Checkbox',
  states: [
    {
      label: 'Unchecked / checked (with label)',
      render: () => (
        <Stack gap={3}>
          <Checkbox id="cb-off" label="Unchecked" />
          <Checkbox id="cb-on" label="Checked" defaultChecked />
        </Stack>
      ),
    },
    {
      label: 'Error',
      render: () => <Checkbox id="cb-err" label="You must accept the terms" error="Required" />,
    },
    {
      label: 'Disabled',
      render: () => (
        <Stack gap={3}>
          <Checkbox id="cb-dis-off" label="Disabled" disabled />
          <Checkbox id="cb-dis-on" label="Disabled checked" defaultChecked disabled />
        </Stack>
      ),
    },
    {
      label: 'No label (bare box)',
      render: () => <Checkbox id="cb-bare" aria-label="Select row" />,
    },
  ],
}

export default story
