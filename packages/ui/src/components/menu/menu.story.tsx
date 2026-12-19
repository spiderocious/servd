import { useState } from 'react'
import { Menu } from './menu'
import type { MenuItem } from './menu'
import { Button } from '../../primitives/button/button'
import { ChevronDown, Clock, Trash2 } from '@icons'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function RangeDemo() {
  const [open, setOpen] = useState(false)
  const [range, setRange] = useState('Last 7 days')
  const ranges = ['Today', 'Last 7 days', 'Last 30 days', 'This year']
  const items: MenuItem[] = ranges.map((r) => ({
    label: r,
    selected: r === range,
    onSelect: () => setRange(r),
  }))
  return (
    <Box maxW="xs">
      <Menu open={open} onClose={() => setOpen(false)} items={items} label="Date range">
        <Button
          variant="secondary"
          weight="medium"
          leftIcon={<Clock size={16} />}
          rightIcon={<ChevronDown size={16} className={open ? 'rotate-180 transition-transform' : 'transition-transform'} />}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          {range}
        </Button>
      </Menu>
    </Box>
  )
}

function ActionsDemo() {
  const [open, setOpen] = useState(false)
  const items: MenuItem[] = [
    { label: 'Rename', onSelect: () => {} },
    { label: 'Duplicate', onSelect: () => {} },
    { label: 'Delete', destructive: true, icon: <Trash2 size={16} />, onSelect: () => {} },
  ]
  return (
    <Box maxW="xs">
      <Menu open={open} onClose={() => setOpen(false)} items={items} align="end" label="Actions">
        <Button
          variant="ghost"
          rightIcon={<ChevronDown size={16} />}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          Actions
        </Button>
      </Menu>
    </Box>
  )
}

function FixedInScrollDemo() {
  const [open, setOpen] = useState(false)
  const items: MenuItem[] = [
    { label: 'Edit table', onSelect: () => {} },
    { label: 'Move to area', onSelect: () => {} },
    { label: 'Delete', destructive: true, icon: <Trash2 size={16} />, onSelect: () => {} },
  ]
  return (
    <Box maxW="xs">
      <div className="h-[120px] overflow-auto rounded-[12px] border border-border p-[12px]">
        <p className="mb-[8px] text-sm text-text-muted">Scrolling container (overflow-auto)</p>
        <div className="flex items-center justify-between py-[8px]">
          <span className="text-sm text-text">Table 4</span>
          <Menu
            open={open}
            onClose={() => setOpen(false)}
            items={items}
            align="end"
            positioning="fixed"
            label="Row actions"
          >
            <Button variant="ghost" size="sm" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
              ⋮
            </Button>
          </Menu>
        </div>
        <div className="h-[200px]" />
      </div>
    </Box>
  )
}

function HeaderedDemo() {
  const [open, setOpen] = useState(false)
  const items: MenuItem[] = [
    { label: 'Settings', onSelect: () => {} },
    { label: 'Support', onSelect: () => {} },
    { label: 'Terms and Conditions', onSelect: () => {} },
  ]
  return (
    <Box maxW="xs">
      <Menu
        open={open}
        onClose={() => setOpen(false)}
        items={items}
        align="end"
        label="Account"
        header={
          <Box>
            <p className="text-sm font-medium text-text">Ada Obi</p>
            <p className="text-xs text-text-muted">ada@servd.app</p>
          </Box>
        }
        footer={
          <button
            type="button"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-[10px] rounded-[8px] px-[12px] py-[9px] text-left text-sm text-text-danger transition-colors hover:bg-negative-bg focus-visible:bg-negative-bg focus-visible:outline-none"
          >
            <Trash2 size={16} aria-hidden="true" />
            <span>Log out</span>
          </button>
        }
      >
        <Button variant="ghost" rightIcon={<ChevronDown size={16} />} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          Account
        </Button>
      </Menu>
    </Box>
  )
}

const story: StoryModule = {
  name: 'Menu',
  states: [
    { label: 'Date-range picker (menuitemradio + selected check)', render: () => <RangeDemo /> },
    { label: 'Row actions (destructive item, align end)', render: () => <ActionsDemo /> },
    { label: 'Fixed positioning inside a scroll area (portal + flip + close-on-scroll)', render: () => <FixedInScrollDemo /> },
    { label: 'Headered menu (header + footer slots — account/switcher pattern)', render: () => <HeaderedDemo /> },
  ],
}

export default story
