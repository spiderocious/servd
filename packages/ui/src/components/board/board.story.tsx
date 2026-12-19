import { Board, BoardColumn } from './board'
import type { StoryModule } from '../../_preview/story-types'

function Ticket({ table, items }: { table: string; items: string }) {
  return (
    <div className="rounded-[10px] border border-border bg-panel p-[12px] shadow-sm">
      <p className="text-sm font-semibold text-text">{table}</p>
      <p className="mt-[4px] text-sm text-text-muted">{items}</p>
    </div>
  )
}

function Demo() {
  return (
    <div className="h-[360px]">
      <Board>
        <BoardColumn title="New" count={2} accentClassName="bg-info">
          <Ticket table="Table 4" items="2× Jollof, 1× Suya" />
          <Ticket table="Table 7" items="1× Egusi" />
        </BoardColumn>
        <BoardColumn title="Cooking" count={1} accentClassName="bg-warning">
          <Ticket table="Table 2" items="3× Pepper soup" />
        </BoardColumn>
        <BoardColumn title="Ready" count={0} accentClassName="bg-positive" emptyState={<p className="text-sm text-text-muted">Nothing ready.</p>}>
          {null}
        </BoardColumn>
      </Board>
    </div>
  )
}

const story: StoryModule = {
  name: 'Board',
  states: [{ label: 'Kitchen orders board — 3 columns, horizontal scroll on narrow', render: () => <Demo /> }],
}

export default story
