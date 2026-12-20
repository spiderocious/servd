import { QueryState } from './query-state'
import type { QueryLike } from './query-state'
import { ErrorState } from './error-state'
import { EmptyState } from './empty-state'
import { Button } from '../../primitives/button'
import { Stack } from '../../primitives/layout/stack'
import { Text } from '../../primitives/text'
import { ClipboardList } from '@icons'
import type { StoryModule } from '../../_preview/story-types'

// The resilient-UI state family (sprint 010): QueryState maps a query's status to the right arm so no
// screen hand-rolls `isLoading ? spinner : data` (the pattern that rendered a failed prod fetch as a
// false "empty" screen). ErrorState / EmptyState are the arms, shown standalone here too.

type Row = { id: string; name: string }

function q<T>(status: QueryLike<T>['status'], data: T | undefined): QueryLike<T> {
  return { status, data, error: status === 'error' ? new Error('boom') : null, refetch: () => {} }
}

const rows: Row[] = [
  { id: '1', name: 'Table 1' },
  { id: '2', name: 'Table 2' },
]

const story: StoryModule = {
  name: 'QueryState',
  states: [
    {
      label: 'ErrorState (with Retry)',
      render: () => <ErrorState error={new Error('network')} onRetry={() => {}} />,
    },
    {
      label: 'ErrorState (no retry)',
      render: () => <ErrorState error={new Error('network')} />,
    },
    {
      label: 'EmptyState',
      render: () => (
        <EmptyState
          title="No tables yet"
          message="Add your first table to generate a QR code."
          icon={<ClipboardList size={24} aria-hidden="true" />}
          action={<Button>Add table</Button>}
        />
      ),
    },
    {
      label: 'QueryState — success',
      render: () => (
        <QueryState
          query={q<Row[]>('success', rows)}
          skeleton={<Text tone="text-muted">Loading…</Text>}
          empty={<EmptyState title="No tables yet" />}
        >
          {(data) => (
            <Stack gap={2}>
              {data.map((r) => (
                <Text key={r.id}>{r.name}</Text>
              ))}
            </Stack>
          )}
        </QueryState>
      ),
    },
    {
      label: 'QueryState — empty arm',
      render: () => (
        <QueryState
          query={q<Row[]>('success', [])}
          skeleton={<Text tone="text-muted">Loading…</Text>}
          empty={<EmptyState title="No tables yet" message="Add a table to start seating guests." />}
        >
          {(data) => <Text>{data.length} rows</Text>}
        </QueryState>
      ),
    },
    {
      label: 'QueryState — error arm (default ErrorState)',
      render: () => (
        <QueryState
          query={q<Row[]>('error', undefined)}
          skeleton={<Text tone="text-muted">Loading…</Text>}
        >
          {(data) => <Text>{data.length} rows</Text>}
        </QueryState>
      ),
    },
  ],
}

export default story
