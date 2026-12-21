import { useState } from 'react'
import { SlugInput } from './slug-input'
import type { SlugStatus } from './slug-input'
import { Box } from '../layout/box/box'
import { Stack } from '../layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ status }: { status: SlugStatus }) {
  const [v, setV] = useState('peppersoup-t04')
  return <SlugInput domain="getservd.io/m" value={v} onChange={setV} status={status} aria-label="Table link" />
}

const story: StoryModule = {
  name: 'SlugInput',
  states: [
    {
      label: 'Statuses',
      render: () => (
        <Box style={{ width: 460 }}>
          <Stack gap={3}>
            <Demo status="idle" />
            <Demo status="checking" />
            <Demo status="available" />
            <Demo status="taken" />
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
