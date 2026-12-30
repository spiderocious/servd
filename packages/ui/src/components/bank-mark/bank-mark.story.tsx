import { BankMark } from './bank-mark'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'BankMark',
  states: [
    {
      label: 'Banks',
      render: () => (
        <>
          <BankMark name="GTBank" />
          <BankMark name="Access Bank" />
          <BankMark name="Zenith Bank" />
          <BankMark name="Some Microfinance Bank" />
        </>
      ),
    },
  ],
}

export default story
