import { useEffect, useState } from 'react'
import { Box, Input, Text } from '@servd/ui'

/**
 * The menu-group title, click-to-rename (sprint 019 B2). Shows the name as a display heading; clicking
 * it (or the pencil affordance) turns it into an input. Enter / blur saves, Esc cancels. No dedicated
 * Figma frame — a standard inline-edit (Feranmi: "come up with something").
 */
export function EditableGroupTitle({
  name,
  saving,
  onRename,
}: Readonly<{ name: string; saving: boolean; onRename: (next: string) => void }>) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(name)

  // Keep the draft in sync when the name changes from outside (e.g. a successful save re-renders).
  useEffect(() => {
    setDraft(name)
  }, [name])

  const commit = () => {
    const next = draft.trim()
    setEditing(false)
    if (next && next !== name) onRename(next)
    else setDraft(name)
  }

  if (editing) {
    return (
      <Box style={{ maxWidth: 420 }}>
        <Input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit()
            if (e.key === 'Escape') {
              setDraft(name)
              setEditing(false)
            }
          }}
          disabled={saving}
          aria-label="Menu group name"
          maxLength={60}
        />
      </Box>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setEditing(true)}
      title="Rename menu group"
      style={{
        background: 'none',
        border: 'none',
        padding: 0,
        margin: 0,
        cursor: 'text',
        textAlign: 'left',
        font: 'inherit',
      }}
    >
      <Text as="h1" size="display" weight="medium">
        {name}
      </Text>
    </button>
  )
}
