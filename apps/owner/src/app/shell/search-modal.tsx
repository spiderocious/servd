import { useEffect, useState } from 'react'
import { Box, Input, Modal, Stack, Text } from '@servd/ui'
import { Search } from '@icons'

/**
 * The ⌘K global search modal. Ported from the old `owner-shell.tsx` SearchModal: a `Modal` shell
 * (scrim + Escape + focus-lock, from @servd/ui) with a search `Input` and an empty-results body.
 * Search results are a later concern — the shell just opens the surface; the input autofocuses.
 */
export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (open) setQuery('')
  }, [open])

  return (
    <Modal open={open} onClose={onClose} title="Search">
      <Stack gap={4}>
        <Input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search orders, menus, tables…"
          leftElement={<Search size={18} />}
          aria-label="Search orders, menus, tables"
        />
        <Box py={6}>
          <Text tone="text-disabled" align="center">
            {query ? `No results for "${query}"` : 'Start typing to search…'}
          </Text>
        </Box>
      </Stack>
    </Modal>
  )
}
