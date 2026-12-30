import { useState } from 'react'
import { AmountField } from './amount-field'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ invalid }: Readonly<{ invalid?: boolean }>) {
  const [v, setV] = useState('850000')
  return <Box maxW="sm"><AmountField value={v} onChange={setV} symbol="₦" invalid={invalid} /></Box>
}
const story: StoryModule = { name: 'AmountField', states: [{ label: 'Default', render: () => <Demo /> }, { label: 'Invalid', render: () => <Demo invalid /> }] }
export default story
