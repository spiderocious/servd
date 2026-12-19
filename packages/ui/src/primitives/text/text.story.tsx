import { Text } from './text'
import { Stack } from '../layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'Text',
  states: [
    {
      label: 'Sizes',
      render: () => (
        <Stack gap={2}>
          <Text size="display">Display — page title (44)</Text>
          <Text size="stat">stat value (30)</Text>
          <Text size="2xl">2xl heading (24)</Text>
          <Text size="xl">xl heading (20)</Text>
          <Text size="lg">lg heading (18)</Text>
          <Text size="base">base — card / section title (16)</Text>
          <Text size="body-lg">body-lg — body / subtitle (15)</Text>
          <Text size="sm">sm — label / nav (14)</Text>
          <Text size="body-sm">body-sm — helper copy (13)</Text>
          <Text size="xs">xs — badge / kbd (12)</Text>
        </Stack>
      ),
    },
    {
      label: 'Weights',
      render: () => (
        <Stack gap={2}>
          <Text weight="normal">normal</Text>
          <Text weight="medium">medium</Text>
          <Text weight="semibold">semibold</Text>
          <Text weight="bold">bold</Text>
        </Stack>
      ),
    },
    {
      label: 'Tones',
      render: () => (
        <Stack gap={2}>
          <Text tone="text">text (default)</Text>
          <Text tone="text-secondary">text-secondary</Text>
          <Text tone="text-muted">text-muted</Text>
          <Text tone="text-disabled">text-disabled</Text>
          <Text tone="text-danger">text-danger</Text>
          <Text tone="text-link">text-link</Text>
        </Stack>
      ),
    },
    {
      label: 'Truncate',
      render: () => (
        <div style={{ width: 200 }}>
          <Text truncate>This is a very long line of text that should clamp to one line with an ellipsis.</Text>
        </div>
      ),
    },
  ],
}

export default story
