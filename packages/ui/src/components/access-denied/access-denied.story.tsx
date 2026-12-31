import { AccessDenied } from './access-denied'
import type { StoryModule } from '../../_preview/story-types'

const noop = (): void => undefined

const story: StoryModule = {
  name: 'AccessDenied',
  states: [
    { label: 'Default', render: () => <AccessDenied onHome={noop} /> },
    { label: 'With code and support', render: () => <AccessDenied what="Reports" code="SV-PERM-ERR-0302" onHome={noop} onContactSupport={noop} /> },
  ],
}

export default story
