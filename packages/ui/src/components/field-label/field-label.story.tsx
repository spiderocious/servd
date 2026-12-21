import { FieldLabel } from './field-label'
import { Stack } from '../../primitives/layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'FieldLabel',
  states: [
    {
      label: 'Variants',
      render: () => (
        <Stack gap={3}>
          <FieldLabel>Table name</FieldLabel>
          <FieldLabel hint="(optional)">Note for staff</FieldLabel>
          <FieldLabel help="Guests see each group as a tab while it is on.">Menu groups on this table</FieldLabel>
        </Stack>
      ),
    },
  ],
}

export default story
