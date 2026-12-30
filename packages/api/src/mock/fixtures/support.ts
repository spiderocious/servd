/**
 * Mock fixture for contact support (C-07):
 *   POST /support/requests → { ref, name }   ({ name, contact, topic, message, … })
 */
import { registerMocks, type MockContext } from '../mock-registry'

let seq = 2480

registerMocks([
  {
    method: 'POST',
    pattern: '/support/requests',
    handler: ({ body }: MockContext): { ref: string; name: string } => {
      const b = body as { name?: string } | null
      seq += 1
      return { ref: `SV-${seq}`, name: b?.name ?? '' }
    },
  },
])

// AI-Snap "Snap with your phone" (C-05): a session that reports the phone as connected with two photos once polled.
let polls = 0
registerMocks([
  {
    method: 'POST',
    pattern: '/owner/aisnap/phone-sessions',
    handler: (): { token: string; url: string; expiresIn: number; photos: string[]; connected: boolean } => {
      polls = 0
      return { token: 'mocktoken', url: 'https://app.getservd.io/snap/mocktoken', expiresIn: 600, photos: [], connected: false }
    },
  },
  {
    method: 'GET',
    pattern: '/owner/aisnap/phone-sessions/:token',
    handler: (): { token: string; url: string; expiresIn: number; photos: string[]; connected: boolean } => {
      polls += 1
      const photos = polls > 1 ? ['https://mock.blob/aisnap/a.jpg', 'https://mock.blob/aisnap/b.jpg'] : []
      return { token: 'mocktoken', url: '', expiresIn: 590, photos, connected: polls > 1 }
    },
  },
])
