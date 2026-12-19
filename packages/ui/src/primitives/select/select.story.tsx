import { Select } from './select'
import { Box } from '../layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Options() {
  return (
    <>
      <option value="quick-service">Quick service</option>
      <option value="fine-dining">Fine dining</option>
      <option value="casual">Casual dining</option>
    </>
  )
}

const story: StoryModule = {
  name: 'Select',
  states: [
    {
      label: 'With placeholder',
      render: () => (
        <Box maxW="sm" w="full">
          <Select id="sel-ph" placeholder="Select type">
            <Options />
          </Select>
        </Box>
      ),
    },
    {
      label: 'Error',
      render: () => (
        <Box maxW="sm" w="full">
          <Select id="sel-err" placeholder="Select type" error="Please choose one">
            <Options />
          </Select>
        </Box>
      ),
    },
    {
      label: 'Disabled',
      render: () => (
        <Box maxW="sm" w="full">
          <Select id="sel-dis" placeholder="Select type" disabled>
            <Options />
          </Select>
        </Box>
      ),
    },
  ],
}

export default story
