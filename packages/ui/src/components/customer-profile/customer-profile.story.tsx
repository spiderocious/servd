import { CustomerProfile } from './customer-profile'
import { Phone, Calendar, Clock, DiningTable, QrCode } from '../../icons'
import type { StoryModule } from '../../_preview/story-types'

const info = [
  { icon: <Phone size={16} />, label: 'Phone number', value: '0800 000 0001', valueBrand: true },
  { icon: <Calendar size={16} />, label: 'First visit', value: '2 Oct 2026 · 7:12 PM' },
  { icon: <Clock size={16} />, label: 'Last order', value: 'Today · 7:46 PM' },
  { icon: <DiningTable size={16} />, label: 'Usual table', value: 'Table 4' },
  { icon: <QrCode size={16} />, label: 'Shared at', value: 'Table 4 QR code' },
]

const staffNotes = [
  {
    id: '1',
    author: 'Tolu A.',
    when: 'Today, 8:02 PM',
    body: 'Likes the corner seat at Table 4. Ask about extra yaji.',
  },
]

const story: StoryModule = {
  name: 'CustomerProfile',
  states: [
    {
      label: 'the customer detail sidebar',
      render: () => (
        <div style={{ width: 360 }}>
          <CustomerProfile
            name="Chidi Obi"
            onDelete={() => {}}
            onCopyNumber={() => {}}
            info={info}
            kitchenNote={{ quote: '“Suya well done, please.”', meta: 'Left on 3 orders · last today' }}
            staffNotes={staffNotes}
            onAddNote={() => {}}
          />
        </div>
      ),
    },
    {
      label: 'no kitchen note, empty staff thread',
      render: () => (
        <div style={{ width: 360 }}>
          <CustomerProfile
            name="Amaka Bello"
            onDelete={() => {}}
            onCopyNumber={() => {}}
            info={info.slice(0, 3)}
            staffNotes={[]}
            onAddNote={() => {}}
          />
        </div>
      ),
    },
  ],
}

export default story
