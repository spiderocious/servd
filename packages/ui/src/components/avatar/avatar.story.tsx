import { Avatar } from './avatar'
import { Row } from '../../primitives/layout/row/row'
import { Stack } from '../../primitives/layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'Avatar',
  states: [
    {
      label: 'Sizes (sm / md / lg) — initials',
      render: () => (
        <Row gap={4} align="center">
          <Avatar name="Tola Balogun" size="sm" />
          <Avatar name="Tola Balogun" size="md" />
          <Avatar name="Tola Balogun" size="lg" />
        </Row>
      ),
    },
    {
      label: 'Tones',
      render: () => (
        <Row gap={4} align="center">
          <Avatar name="Ada Obi" tone="brand" />
          <Avatar name="Ada Obi" tone="green" />
          <Avatar name="Ada Obi" tone="pink" />
          <Avatar name="Ada Obi" tone="neutral" />
        </Row>
      ),
    },
    {
      label: 'Photo + fallback glyph (no name)',
      render: () => (
        <Stack gap={2}>
          <Avatar name="Ada Obi" src="https://i.pravatar.cc/120?img=5" size="lg" />
          <Avatar size="lg" />
        </Stack>
      ),
    },
  ],
}

export default story
