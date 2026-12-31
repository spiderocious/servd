import { useState } from 'react'
import { GuestDetailsSheet } from './guest-details-sheet'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ phoneError }: { phoneError?: string }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  return (
    <div style={{ position: 'relative', height: 520, overflow: 'hidden', transform: 'translateZ(0)' }}>
      <GuestDetailsSheet
        restaurantName="Jollof Palace"
        name={name}
        onNameChange={setName}
        phone={phone}
        onPhoneChange={setPhone}
        phoneError={phoneError ?? null}
        onSubmit={() => {}}
        onSkip={() => {}}
      />
    </div>
  )
}

const story: StoryModule = {
  name: 'GuestDetailsSheet',
  states: [
    { label: 'Default', render: () => <Demo /> },
    { label: 'Phone error', render: () => <Demo phoneError="Enter a valid phone number." /> },
  ],
}

export default story
