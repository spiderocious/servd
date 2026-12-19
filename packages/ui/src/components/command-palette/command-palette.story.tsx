import { useState } from 'react'
import { CommandPalette } from './command-palette'
import { Button } from '../../primitives/button/button'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  return (
    <Box maxW="md">
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open search (⌘K)
      </Button>
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        query={query}
        onQueryChange={setQuery}
        placeholder="Search orders, menus, tables…"
      >
        <div className="flex items-center justify-center px-[16px] py-[32px]">
          <p className="text-sm text-text-disabled">
            {query ? `No results for "${query}"` : 'Start typing to search…'}
          </p>
        </div>
      </CommandPalette>
    </Box>
  )
}

const story: StoryModule = {
  name: 'CommandPalette',
  states: [{ label: 'Open the ⌘K search overlay', render: () => <Demo /> }],
}

export default story
