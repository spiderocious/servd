---
name: QueryState
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: "Error state" (6 variants · 6122:19172, 6122:19589, 6122:19110 …) — figma-sync
since: 0.2.0
props:
  - { name: query, type: "QueryLike<T>", default: undefined }
  - { name: skeleton, type: "ReactNode", default: undefined }
  - { name: children, type: "(data: T) => ReactNode", default: undefined }
  - { name: empty, type: "ReactNode", default: undefined }
  - { name: isEmpty, type: "(data: T) => boolean", default: "Array.isArray && length === 0" }
  - { name: error, type: "(err, retry) => ReactNode", default: "ErrorState" }
states: [pending, error, empty, success]
depends_on: [ErrorState, EmptyState, Skeleton]
tokens:
  - --color-text
  - --color-text-muted
---

## What it is

The one wrapper every data-backed region uses to turn a react-query result into the right UI for its
status, so no screen hand-rolls `isLoading ? spinner : data` (the pattern that made a failed fetch in
prod render as a false "empty" screen with no error and no toast). It maps the four states:

- **pending** → the `skeleton` you pass (a shape-matched placeholder — `DataTable loading`,
  `Card`/`Stat` loading, or composed `Skeleton` blocks), never a bare spinner.
- **error** → `ErrorState` (title + resolved message + Retry wired to the query's `refetch`). The
  global `QueryCache.onError` toast (from `@servd/api`) fires in parallel; this is the in-place arm.
- **empty** → opt-in. Only renders when you pass `empty` AND `isEmpty(data)` is true. Default
  `isEmpty` treats an empty array as empty; override for object/paged shapes.
- **success** → `children(data)` with `data` narrowed non-null.

`QueryLike<T>` is a structural type (`{ status, data, error, refetch? }`) — **no `@tanstack/react-query`
import in `@servd/ui`**; a `UseQueryResult` satisfies it by shape.

## When to use / not use

- **Use** to wrap any region fed by a single query (a table, a list, a detail panel, a stat row).
- **Do not** wrap the owner dashboard's `useHasMenu`/`useHasTables`/`useHasStaff` onboarding probes —
  those treat "no data" as a real product state, not an empty/error to surface.
- **Do not** wrap shell-level/auth queries — a failed session is the guard's job (redirect) plus the
  global toast, not an in-place ErrorState inside the shell.
- For a region with no known shape (a button action), a `Spinner` is still correct — not this.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `query` | `QueryLike<T>` | — | `{ status, data, error, refetch }`; a react-query `UseQueryResult` fits structurally. |
| `skeleton` | `ReactNode` | — | **Required.** Pending placeholder — pass a shape-matched one (e.g. `<DataTable … loading/>`), not a spinner. |
| `children` | `(data: T) => ReactNode` | — | Rendered only on success; `data` is narrowed non-null. |
| `empty` | `ReactNode` | — | Usually an `<EmptyState …/>`. Omit to treat an empty result as success (object-returning queries). |
| `isEmpty` | `(data: T) => boolean` | array-empty | Opt-in empty detection; only consulted when `empty` is set. |
| `error` | `(err, retry) => ReactNode` | `<ErrorState>` | Override the error arm. Default renders `ErrorState` with Retry wired to `query.refetch`. |

## States

`pending` — the `skeleton` slot. `error` — `ErrorState` with Retry. `empty` — the `empty` slot (opt-in).
`success` — `children(data)`.

## Examples

```tsx
import { QueryState, EmptyState, DataTable } from '@servd/ui'

const q = useTables()
<QueryState
  query={q}
  skeleton={<DataTable columns={cols} rows={[]} rowKey={(r) => r.id} loading />}
  empty={<EmptyState title="No tables yet" message="Add a table to start seating guests." />}
>
  {(tables) => <DataTable columns={cols} rows={tables} rowKey={(t) => t.id} />}
</QueryState>
```

## Do / Don't

- ✅ pass a skeleton that matches the success shape so the page doesn't jump when data lands.
- ✅ let the global `QueryCache.onError` toast handle the transient notice; `ErrorState` is the in-place arm.
- ❌ `q.isLoading ? <Spinner/> : <Table rows={q.data ?? []}/>` in a screen — that renders a failed read as empty.
- ❌ wrap onboarding probes or shell/auth queries (see above).
