---
name: ListRow
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: "List row" (3 variants · 2056:8030, 6006:2136, 2050:7809) — figma-sync
since: 0.1.0
props:
  - { name: leading, type: ReactNode, default: undefined }
  - { name: title, type: string, default: undefined }
  - { name: subtitle, type: string, default: undefined }
  - { name: value, type: ReactNode, default: undefined }
  - { name: meta, type: ReactNode, default: undefined }
  - { name: status, type: ReactNode, default: undefined }
  - { name: onClick, type: "() => void", default: undefined }
states: [default, clickable, with-leading, with-value, with-status]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
---

## What it is

One row in a list: an optional leading slot, a title + subtitle, an optional trailing value/meta
pair, an optional trailing `status` pill, and a chevron when the row is clickable. Rows sit directly
on a panel and divide with a bottom border (last row's border is suppressed).

## When to use / not use

- **Use** for list/table rows: report rows, settings rows, selectable items.
- **Pass `onClick`** to make the row a button (adds hover + chevron); omit it for a static row.
- **Use** a card (`StatCard`, `OrderCard`, …) when the item needs a richer two-dimensional layout.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | — | Primary line (required). |
| `subtitle` | `string` | — | Secondary line under the title. |
| `leading` | `ReactNode` | — | Leading slot (avatar/icon/index). |
| `value` | `ReactNode` | — | Trailing emphasized value. |
| `meta` | `ReactNode` | — | Trailing secondary line under the value. |
| `status` | `ReactNode` | — | Trailing status pill (`Badge`) before the chevron. |
| `onClick` | `() => void` | — | Makes the row a button; shows chevron + hover. |

## States

`default` (static) · `clickable` (hover + chevron) · `with-leading` · `with-value` · `with-status`.

## Examples

```tsx
import { ListRow, Badge } from '@servd/ui'

// frontend/src/features/owner/screen/owner-reports-waiter-calls-screen.tsx
<ListRow
  title={r.table}
  meta={`${r.time} · ${r.reason} · ${r.by}`}
  value={r.response}
  status={<Badge variant={r.slow ? 'negative' : 'positive'}>{r.status}</Badge>}
  onClick={() => onSelect(r.id)}
/>
```

**API note:** `status` was added here because the report screens needed a trailing status pill and
had hand-rolled a *local* `ListRow` in `owner/screen/parts/report-ui.tsx` to get it. Folding `status`
into the shared component lets Agent 2 delete that local copy.

Call sites: `owner-reports-waiter-calls-screen.tsx`, `owner/screen/parts/report-ui.tsx` (local dup),
`design-system-screen.tsx`.

## Do / Don't

- ✅ `<ListRow title="…" value="…" status={<Badge … />} onClick={…} />`
- ❌ re-create a local ListRow in a screen to add a slot — flag the missing prop instead.
