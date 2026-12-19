import { FormField } from './form-field'
import { Input } from '../../primitives/input/input'
import { Stack } from '../../primitives/layout/stack/stack'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'FormField',
  states: [
    {
      label: 'Default / hint / required / error',
      render: () => (
        <Box maxW="sm" w="full">
          <Stack gap={4}>
            <FormField label="Email" htmlFor="ff-email">
              <Input id="ff-email" type="email" placeholder="admin@restaurant.ng" />
            </FormField>
            <FormField label="Business name" htmlFor="ff-biz" hint="As it appears on your receipts.">
              <Input id="ff-biz" placeholder="Mama's Kitchen" />
            </FormField>
            <FormField label="Phone" htmlFor="ff-phone" required>
              <Input id="ff-phone" placeholder="080…" />
            </FormField>
            <FormField label="Email" htmlFor="ff-err" error="Invalid email address">
              <Input id="ff-err" type="email" defaultValue="bad-email" error="Invalid email address" />
            </FormField>
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
