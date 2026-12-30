import { useState } from 'react'
import { PauseCircle } from '@icons'
import { Button } from '../../primitives/button'
import { Box } from '../../primitives/layout/box'
import { Flex } from '../../primitives/layout/flex'
import { Row } from '../../primitives/layout/row'
import { Spacer } from '../../primitives/layout/spacer'
import { Stack } from '../../primitives/layout/stack'
import { Text } from '../../primitives/text'
import { useIsMobile } from '../../primitives/layout/responsive'
import { Avatar } from '../avatar'
import { Drawer } from '../drawer'
import { ListRow } from '../list-row'
import { Modal } from '../modal'
import { cn } from '@servd/core'

/** One teammate who could cover the waiter's calls. */
export interface BreakCover {
  id: string
  name: string
  /** Secondary line, e.g. "Main hall · 2 tables · available". */
  meta: string
}

export interface BreakDialogProps {
  open: boolean
  onClose: () => void
  /** Called with the chosen cover's id (or `null`) and the length in minutes (`null` = "Until back"). */
  onStart: (coverId: string | null, minutes: number | null) => void
  /** Teammates who could cover. Empty → a "no one else on shift" note. The first is the default cover. */
  covers: ReadonlyArray<BreakCover>
  /** Preset lengths in minutes. Default 10 / 15 / 30 (an "Until back" pill is always appended). */
  presets?: ReadonlyArray<number>
  /** Initially selected preset. Default 15. */
  defaultMinutes?: number
  /** Disables + spins the start button while the request is in flight. */
  pending?: boolean
}

const DEFAULT_PRESETS: ReadonlyArray<number> = [10, 15, 30]

/** One duration tile (Figma "D · 15 min"): 12px radius, 13/18 semibold; selected = brand fill, no border. */
function DurationTile({ label, selected, onClick }: Readonly<{ label: string; selected: boolean; onClick: () => void }>) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'min-w-0 flex-1 cursor-pointer rounded-[12px] py-[11px] text-[13px] leading-[18px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus',
        selected ? 'bg-brand text-white' : 'border border-border bg-panel text-text hover:bg-action-secondary-hover',
      )}
    >
      {label}
    </button>
  )
}

function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name
}

/**
 * BreakDialog — "Take a break" (Figma 6006:4657 tablet/desktop dialog, 6006:3399 phone bottom sheet).
 * How long (10 / 15 / 30 min / Until back), who covers (defaults to the first teammate; "Change" swaps
 * the card for a picker) and a "Start N min break" action. Centred 460px dialog from `md` up, a bottom
 * sheet on phone (full-width primary, no Cancel). Presentational: the app maps its roster to `covers`.
 */
export function BreakDialog({
  open,
  onClose,
  onStart,
  covers,
  presets = DEFAULT_PRESETS,
  defaultMinutes = 15,
  pending,
}: Readonly<BreakDialogProps>) {
  const isMobile = useIsMobile()
  const [minutes, setMinutes] = useState<number | null>(defaultMinutes)
  // undefined = the default cover; '' = explicitly no one.
  const [picked, setPicked] = useState<string | undefined>(undefined)
  const [changing, setChanging] = useState(false)

  const cover = picked === undefined ? covers[0] : covers.find((c) => c.id === picked)
  const startLabel = minutes === null ? 'Start break' : `Start ${minutes} min break`

  const close = () => {
    setChanging(false)
    onClose()
  }

  const body = (
    <Flex direction="col" style={{ gap: 14 }}>
      <Text tone="text-muted" style={{ fontSize: 14, lineHeight: '20px', letterSpacing: 'normal' }}>
        {`New calls from your tables go to ${cover ? firstName(cover.name) : 'the floor'} while you’re away. Your open orders stay with you.`}
      </Text>

      <Text weight="medium" style={{ fontSize: 14, lineHeight: '20px', letterSpacing: 'normal' }}>
        How long?
      </Text>
      <Flex align="start" style={{ gap: 8 }}>
        {presets.map((m) => (
          <DurationTile key={m} label={`${m} min`} selected={minutes === m} onClick={() => setMinutes(m)} />
        ))}
        <DurationTile label="Until back" selected={minutes === null} onClick={() => setMinutes(null)} />
      </Flex>

      {covers.length === 0 ? (
        <Box bg="page" radius="input" px={4} py={3}>
          <Text size="body-sm" tone="text-muted">
            No one else is on shift right now — your manager will see you’re on break.
          </Text>
        </Box>
      ) : changing ? (
        <Stack gap={1}>
          {covers.map((c) => (
            <ListRow
              key={c.id}
              leading={<Avatar name={c.name} size="sm" tone="pink" />}
              title={c.name}
              subtitle={c.meta}
              onClick={() => {
                setPicked(c.id)
                setChanging(false)
              }}
            />
          ))}
          <ListRow
            title="No one in particular"
            subtitle="Calls go to the whole floor"
            onClick={() => {
              setPicked('')
              setChanging(false)
            }}
          />
        </Stack>
      ) : (
        <Box bg="page" radius="input" style={{ paddingInline: 12, paddingBlock: 10 }}>
          <Row style={{ gap: 10 }}>
            {cover ? <Avatar name={cover.name} size="sm" tone="pink" /> : null}
            <Stack>
              <Text weight="semibold" style={{ fontSize: 14, lineHeight: '20px', letterSpacing: 'normal' }}>
                {cover ? `${cover.name} covers you` : 'No one in particular'}
              </Text>
              <Text size="xs" tone="text-muted">
                {cover ? cover.meta : 'Calls go to the whole floor'}
              </Text>
            </Stack>
            <Spacer grow />
            <button
              type="button"
              onClick={() => setChanging(true)}
              className="cursor-pointer rounded-pill border-0 bg-transparent p-0 text-[13px] leading-[18px] font-semibold text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
            >
              Change
            </button>
          </Row>
        </Box>
      )}

      <Flex align="start" justify={isMobile ? 'center' : 'end'} style={{ gap: 8 }}>
        {isMobile ? null : (
          <Button variant="secondary" size="lg" className="h-[46px] px-[19px]" onClick={close}>
            Cancel
          </Button>
        )}
        <Button
          variant="primary"
          size="lg"
          className="px-[18px]"
          fullWidth={isMobile}
          loading={pending}
          leftIcon={<PauseCircle size={16} />}
          onClick={() => onStart(cover ? cover.id : null, minutes)}
        >
          {startLabel}
        </Button>
      </Flex>
    </Flex>
  )

  if (isMobile) {
    return (
      <Drawer open={open} onClose={close} direction="bottom" bare>
        <Flex direction="col" style={{ gap: 14 }}>
          <Text as="h2" weight="semibold" style={{ fontSize: 18, lineHeight: '24px', letterSpacing: 'normal' }}>
            Take a break
          </Text>
          {body}
        </Flex>
      </Drawer>
    )
  }
  // No Modal header (Figma has no hairline/X): the title is part of the 24px-padded body; the scrim and
  // Escape still close it.
  return (
    <Modal open={open} onClose={close} contentClassName="max-w-[460px]" bare>
      <Flex direction="col" style={{ gap: 14, padding: 4 }}>
        <Text as="h2" weight="semibold" style={{ fontSize: 20, lineHeight: '26px', letterSpacing: 'normal' }}>
          Take a break
        </Text>
        {body}
      </Flex>
    </Modal>
  )
}
