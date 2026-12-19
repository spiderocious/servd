import { CallCard } from './call-card'
import { Stack } from '../../primitives/layout/stack/stack'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'CallCard',
  states: [
    {
      label: 'default · with note · accepting',
      render: () => (
        <Box maxW="sm">
          <Stack gap={3}>
            <CallCard tableNumber={12} reason="Water refill" location="Patio" timer="0:38"
                      onAccept={() => {}} onPass={() => {}} />
            <CallCard tableNumber={7} reason="Bill, please" note="We're ready to pay, thanks!"
                      timer="2:10" onAccept={() => {}} onPass={() => {}} />
            <CallCard tableNumber="A3" reason="Need cutlery" timer="0:12"
                      accepting onAccept={() => {}} onPass={() => {}} />
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
