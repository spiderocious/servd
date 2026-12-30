import { SupportThread } from './support-thread'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'SupportThread',
  states: [
    {
      label: 'Waiting on you',
      render: () => (
        <Box maxW="md" style={{ height: 460 }}>
          <SupportThread
            subject="My last invoice looks wrong"
            reference="SV-2483"
            status="waiting_on_you"
            onSend={async () => undefined}
            onToggleResolved={async () => undefined}
            messages={[
              { id: '1', authorKind: 'user', authorName: 'You', body: 'My last invoice looks wrong, please check.', attachments: [], at: new Date().toISOString() },
              { id: '2', authorKind: 'admin', authorName: 'Tola', body: 'Thanks — we are checking the invoice now.', attachments: [], at: new Date().toISOString() },
            ]}
          />
        </Box>
      ),
    },
  ],
}
export default story
