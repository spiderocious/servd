import { Button, DropdownButton, Flex, Row, Spacer, Stack, Tabs, useBreakpoint } from '@servd/ui'
import type { MenuItem, TabItem } from '@servd/ui'
import { Download } from '@icons'

type Tab = 'all' | 'categories' | 'addons'

/**
 * The tabs + tools row under the header: the section `Tabs` (All items / Categories / Add-ons with
 * counts), a category filter (All-items tab only), and a "Needs attention" filter toggle. Ported from
 * the tabs/tools block of `owner-menu-group-screen.tsx:1411`.
 */
export function MenuGroupTools({
  tab,
  counts,
  onTab,
  categoryFilter,
  categoryOptions,
  onCategoryFilter,
  needsAttention,
  onToggleNeedsAttention,
}: {
  tab: Tab
  counts: Record<Tab, number>
  onTab: (tab: Tab) => void
  categoryFilter: string | null
  categoryOptions: string[]
  onCategoryFilter: (value: string | null) => void
  needsAttention: boolean
  onToggleNeedsAttention: () => void
}) {
  const tabs: TabItem[] = [
    { id: 'all', label: 'All items', count: counts.all },
    { id: 'categories', label: 'Categories', count: counts.categories },
    { id: 'addons', label: 'Add-ons', count: counts.addons },
  ]

  const filterItems: MenuItem[] = [
    { label: 'All categories', onSelect: () => onCategoryFilter(null) },
    ...categoryOptions.map((name) => ({ label: name, onSelect: () => onCategoryFilter(name) })),
  ]
  const isPhone = useBreakpoint() === 'base'

  const tabsEl = <Tabs tabs={tabs} value={tab} onChange={(id) => onTab(id as Tab)} label="Menu sections" />
  const tools = (
    <>
      {tab === 'all' && (
        <DropdownButton variant="secondary" items={filterItems} align="end" menuLabel="Filter by category">
          {categoryFilter ?? 'All categories'}
        </DropdownButton>
      )}
      <Button
        variant={needsAttention ? 'primary' : 'secondary'}
        size="sm"
        aria-pressed={needsAttention}
        onClick={onToggleNeedsAttention}
      >
        {needsAttention ? 'Needs attention' : 'Filter view'}
      </Button>
      <Button variant="secondary" size="sm" leftIcon={<Download size={16} />}>
        Download
      </Button>
    </>
  )

  // On phone the tabs (which scroll horizontally) get their own row and the tools wrap below them.
  if (isPhone) {
    return (
      <Stack gap={3}>
        {tabsEl}
        <Flex direction="row" gap={2} align="center" wrap>
          {tools}
        </Flex>
      </Stack>
    )
  }

  return (
    <Row gap={4} align="end">
      {tabsEl}
      <Spacer grow />
      <Row gap={2} align="center">
        {tools}
      </Row>
    </Row>
  )
}
