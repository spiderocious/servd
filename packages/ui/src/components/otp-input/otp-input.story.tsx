import { useState } from 'react'
import { OtpInput } from './otp-input'
import { Stack } from '../../primitives/layout/stack/stack'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ error }: { error?: string }) {
  const [code, setCode] = useState('')
  return <OtpInput value={code} onChange={setCode} error={error} />
}

const story: StoryModule = {
  name: 'OtpInput',
  states: [
    {
      label: 'default · error (interactive)',
      render: () => (
        <Box maxW="sm">
          <Stack gap={4}>
            <Demo />
            <Demo error="Incorrect code" />
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
