import { ErrorPage } from './error-page'
import type { StoryModule } from '../../_preview/story-types'

const noop = (): void => undefined

const story: StoryModule = {
  name: 'ErrorPage',
  states: [
    { label: '404 · Page not found', render: () => <ErrorPage variant="not-found" onPrimary={noop} onSecondary={noop} /> },
    {
      label: 'Something went wrong',
      render: () => (
        <ErrorPage variant="error" onPrimary={noop} onSecondary={noop} onContactSupport={noop} occurredAt={new Date(2026, 11, 30, 19, 52)} />
      ),
    },
  ],
}

export default story
