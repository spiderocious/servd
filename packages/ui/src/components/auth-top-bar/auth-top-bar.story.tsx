import { AuthTopBar } from './auth-top-bar'
import { Stack } from '../../primitives/layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'AuthTopBar',
  states: [
    {
      label: 'Log in / Sign up',
      render: () => (
        // Full-width wrappers so the bar spans the canvas and `justify-between` reads true
        // (logo hard-left, nav hard-right) — the auth screens render it at viewport width.
        <Stack gap={4} className="w-full">
          <div className="w-full overflow-hidden rounded-[12px] border border-border">
            <AuthTopBar onLoginOrSignup={() => {}} onContactSupport={() => {}} />
          </div>
          <div className="w-full overflow-hidden rounded-[12px] border border-border">
            <AuthTopBar loginLabel="Sign up" onLoginOrSignup={() => {}} onContactSupport={() => {}} />
          </div>
        </Stack>
      ),
    },
  ],
}

export default story
