import { useState } from 'react'
import { Text } from '@servd/ui'

/**
 * A compact key/value view for a small JSON blob (the audit log `details`). Shows the first couple of
 * entries inline; a disclosure toggles the rest. Composition + inline token styles only (no Tailwind),
 * so it is safe to use from a feature screen. Values are stringified defensively.
 *
 * This is the "JSON/details viewer" the admin RFC flagged as a possible new component — kept app-local
 * (admin only, a simple <dl>-style composition) rather than added to @servd/ui, per the prefer-reuse
 * rule. Promote it to @servd/ui if another app needs the same thing.
 */
export function DetailsPeek({ details }: { details?: Record<string, unknown> }) {
  const [expanded, setExpanded] = useState(false)
  const entries = Object.entries(details ?? {})

  if (entries.length === 0) {
    return (
      <Text size="body-sm" tone="text-muted">
        —
      </Text>
    )
  }

  const INLINE = 2
  const shown = expanded ? entries : entries.slice(0, INLINE)
  const hiddenCount = entries.length - shown.length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
      {shown.map(([key, value]) => (
        <div key={key} style={{ display: 'flex', gap: 6, minWidth: 0, alignItems: 'baseline' }}>
          <Text as="span" size="body-sm" tone="text-muted" style={{ flexShrink: 0 }}>
            {key}:
          </Text>
          <Text as="span" size="body-sm" truncate style={{ fontVariantNumeric: 'tabular-nums' }}>
            {stringify(value)}
          </Text>
        </div>
      ))}
      {hiddenCount > 0 && !expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}
        >
          <Text as="span" size="body-sm" tone="text-link">
            +{hiddenCount} more
          </Text>
        </button>
      ) : null}
      {expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(false)}
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}
        >
          <Text as="span" size="body-sm" tone="text-link">
            Show less
          </Text>
        </button>
      ) : null}
    </div>
  )
}

function stringify(value: unknown): string {
  if (value === null || value === undefined) return '—'
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}
