import { useState } from 'react'
import { BillingCycleToggle, type BillingCycle } from './billing-cycle-toggle'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [cycle, setCycle] = useState<BillingCycle>('monthly')
  return <BillingCycleToggle value={cycle} onChange={setCycle} />
}

const story: StoryModule = {
  name: 'BillingCycleToggle',
  states: [{ label: 'Monthly / Quarterly / Annually (interactive)', render: () => <Demo /> }],
}

export default story
