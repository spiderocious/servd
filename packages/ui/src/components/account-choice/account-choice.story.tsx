import { useState } from 'react'
import { AccountChoice } from './account-choice'
import { BankMark } from '../bank-mark'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [sel, setSel] = useState('a')
  return (
    <Box maxW="sm">
      <div className="flex flex-col gap-2">
        <AccountChoice title="GTBank •••• 4821" subtitle="Peppersoup Villa Ltd · Default" mark={<BankMark name="GTBank" size={32} />} selected={sel === 'a'} onSelect={() => setSel('a')} />
        <AccountChoice title="Access Bank •••• 0937" subtitle="Peppersoup Villa Ltd · Ikeja account" mark={<BankMark name="Access Bank" size={32} />} selected={sel === 'b'} onSelect={() => setSel('b')} />
        <AccountChoice title="Zenith Bank •••• 2276" subtitle="Can receive payouts from 24 Dec, 4:12 pm" mark={<BankMark name="Zenith Bank" size={32} />} selected={false} disabled onSelect={() => undefined} />
      </div>
    </Box>
  )
}
const story: StoryModule = { name: 'AccountChoice', states: [{ label: 'Choose an account', render: () => <Demo /> }] }
export default story
