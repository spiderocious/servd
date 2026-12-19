import { ListRow } from './list-row'
import { Badge } from '../badge/badge'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'ListRow',
  states: [
    {
      label: 'Static / clickable / value+meta / status',
      render: () => (
        <Box bg="panel" radius="card" border="border" w="full" maxW="md">
          <ListRow title="Opening hours" subtitle="Mon–Sun, 9am–10pm" />
          <ListRow title="Payout account" subtitle="GTBank ••• 4821" onClick={() => {}} />
          <ListRow title="Table 12" meta="2:14pm · Water · Ade" value="38s" onClick={() => {}} />
          <ListRow
            title="Table 7"
            meta="2:20pm · Bill · Tunde"
            value="2m 10s"
            status={<Badge variant="negative">Slow</Badge>}
            onClick={() => {}}
          />
        </Box>
      ),
    },
  ],
}

export default story
