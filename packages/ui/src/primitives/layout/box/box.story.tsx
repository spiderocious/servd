import { Box } from './box'
import type { StoryModule } from '../../../_preview/story-types'

const story: StoryModule = {
  name: 'Box',
  states: [
    {
      label: 'Panel surface (bg + radius + border + padding)',
      render: () => (
        <Box bg="panel" radius="card" border="border" p={5}>
          A padded panel — <code>bg=&quot;panel&quot; radius=&quot;card&quot; border=&quot;border&quot; p=&#123;5&#125;</code>
        </Box>
      ),
    },
    {
      label: 'Backgrounds',
      render: () => (
        <>
          <Box bg="page" p={4} radius="input">page</Box>
          <Box bg="panel" p={4} radius="input" border="border">panel</Box>
          <Box bg="brand" color="text-on-dark" p={4} radius="input">brand</Box>
          <Box bg="info-bg" p={4} radius="input">info-bg</Box>
        </>
      ),
    },
    {
      label: 'Radii',
      render: () => (
        <>
          <Box bg="panel" border="border" p={4} radius="input">input</Box>
          <Box bg="panel" border="border" p={4} radius="card">card</Box>
          <Box bg="panel" border="border" p={4} radius="drawer">drawer</Box>
          <Box bg="panel" border="border" px={5} py={2} radius="pill">pill</Box>
        </>
      ),
    },
    {
      label: 'Text colors',
      render: () => (
        <>
          <Box color="text">text</Box>
          <Box color="text-secondary">text-secondary</Box>
          <Box color="text-muted">text-muted</Box>
          <Box color="text-danger">text-danger</Box>
        </>
      ),
    },
    {
      label: 'Polymorphic + max-width',
      render: () => (
        <Box as="section" maxW="sm" bg="panel" border="border" radius="card" p={4}>
          <code>as=&quot;section&quot; maxW=&quot;sm&quot;</code> — a constrained container element.
        </Box>
      ),
    },
  ],
}

export default story
