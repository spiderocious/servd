import { useState } from 'react'
import { Radio, RadioGroup } from './radio'
import { Box } from '../layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [value, setValue] = useState('transfer')
  return (
    <Box maxW="sm">
      <RadioGroup value={value} onChange={setValue} label="Payout method">
        <Radio value="transfer" label="Bank transfer" />
        <Radio value="card" label="Debit card" />
        <Radio value="wallet" label="Wallet balance" />
        <Radio value="cheque" label="Cheque (unavailable)" disabled />
      </RadioGroup>
      <p className="pt-[12px] text-sm text-text-muted">Selected: {value}</p>
    </Box>
  )
}

const story: StoryModule = {
  name: 'Radio',
  states: [{ label: 'RadioGroup with a disabled option', render: () => <Demo /> }],
}

export default story
