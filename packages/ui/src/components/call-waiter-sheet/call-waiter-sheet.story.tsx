import { useState } from 'react'
import { CallWaiterSheet } from './call-waiter-sheet'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [reason, setReason] = useState<string | null>('b')
  const [note, setNote] = useState('')
  return (
    <CallWaiterSheet
      tableLabel="Table 2"
      reasons={[{ id: 'a', label: 'Complaint' }, { id: 'b', label: 'Extra plates or cutlery' }, { id: 'c', label: 'Something else' }]}
      reasonId={reason}
      onReasonChange={setReason}
      note={note}
      onNoteChange={setNote}
      onSubmit={() => undefined}
      onClose={() => undefined}
    />
  )
}

const story: StoryModule = { name: 'CallWaiterSheet', states: [{ label: 'With a reason selected (fixed overlay)', render: () => <Demo /> }] }
export default story
