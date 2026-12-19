import { useState } from 'react'
import { LoginMethodToggle, type LoginMethod } from './login-method-toggle'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [method, setMethod] = useState<LoginMethod>('email')
  return (
    <Box maxW="xs">
      <LoginMethodToggle value={method} onChange={setMethod} />
    </Box>
  )
}

const story: StoryModule = {
  name: 'LoginMethodToggle',
  states: [{ label: 'Email / Phone (interactive)', render: () => <Demo /> }],
}

export default story
