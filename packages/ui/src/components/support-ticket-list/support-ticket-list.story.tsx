import { SupportTicketList } from './support-ticket-list'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'SupportTicketList',
  states: [
    {
      label: 'Two conversations',
      render: () => (
        <Box maxW="md">
          <SupportTicketList
            onOpen={() => undefined}
            tickets={[
              { id: '1', ref: 'SV-2483', subject: 'My last invoice looks wrong', preview: 'Thanks — we are checking the invoice now.', status: 'waiting_on_you', unread: true, at: new Date().toISOString() },
              { id: '2', ref: 'SV-2470', subject: 'QR code not scanning on Table 4', preview: 'It works now, thank you!', status: 'resolved', unread: false, at: '2026-12-22T10:00:00Z' },
            ]}
          />
        </Box>
      ),
    },
  ],
}
export default story
