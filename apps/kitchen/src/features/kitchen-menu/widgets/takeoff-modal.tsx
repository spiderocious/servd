import { useState } from 'react'
import { Box, Button, Input, Modal, Radio, RadioGroup, Row, Stack, Text } from '@servd/ui'
import type { DishStatus } from '../../../data/types'

interface TakeoffDish {
  id: string
  name: string
}

interface TakeoffModalProps {
  dish: TakeoffDish | null
  onClose: () => void
  /** `until` is a real ISO timestamp the server stores; null = indefinite (off until turned back on). */
  onConfirm: (status: Exclude<DishStatus, 'available'>, until: string | null) => void
}

type HowLong = 'today' | 'until_time' | 'unavailable'

const HOW_LONG: { id: HowLong; label: string; description: string }[] = [
  { id: 'today', label: 'Sold out for today', description: 'Comes back on its own at midnight.' },
  { id: 'until_time', label: 'Sold out until a time', description: 'Comes back on its own later today.' },
  {
    id: 'unavailable',
    label: 'Unavailable',
    description: 'Stays off until someone in the kitchen turns it back on.',
  },
]

function midnightTonightIso(): string {
  const d = new Date()
  d.setHours(24, 0, 0, 0)
  return d.toISOString()
}

/** "Take <dish> off the menu?" — the kitchen's sold-out sheet. Figma 2233:1047 (mobile 2233:1898). */
export function TakeoffModal({ dish, onClose, onConfirm }: Readonly<TakeoffModalProps>) {
  const [howLong, setHowLong] = useState<HowLong>('today')
  const [untilTime, setUntilTime] = useState('18:00')

  function handleConfirm() {
    if (!dish) return
    const status: Exclude<DishStatus, 'available'> = howLong === 'unavailable' ? 'unavailable' : 'sold_out'
    let until: string | null = null
    if (howLong === 'today') {
      until = midnightTonightIso()
    } else if (howLong === 'until_time') {
      const [h, m] = untilTime.split(':').map(Number)
      const d = new Date()
      d.setHours(h ?? 18, m ?? 0, 0, 0)
      if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1)
      until = d.toISOString()
    }
    onConfirm(status, until)
  }

  return (
    <Modal open={!!dish} title={dish ? `Take ${dish.name} off the menu?` : ''} onClose={onClose}>
      <Stack gap={6}>
        <Text size="body-sm" tone="text-muted">
          Guests and waiters stop seeing it straight away.
        </Text>

        <Stack gap={3}>
          <Text size="sm" weight="medium">
            How long for
          </Text>
          <RadioGroup value={howLong} onChange={(v) => setHowLong(v as HowLong)} label="How long for">
            {HOW_LONG.map((opt) => (
              <Row key={opt.id} justify="between" align="center" gap={3}>
                <Radio
                  value={opt.id}
                  label={
                    <Stack gap={1}>
                      <Text size="sm" weight="medium">
                        {opt.label}
                      </Text>
                      <Text size="body-sm" tone="text-muted">
                        {opt.description}
                      </Text>
                    </Stack>
                  }
                />
                {opt.id === 'until_time' && howLong === 'until_time' && (
                  <Box style={{ width: 120 }}>
                    <Input
                      type="time"
                      value={untilTime}
                      onChange={(e) => setUntilTime(e.target.value)}
                      aria-label="Sold out until"
                    />
                  </Box>
                )}
              </Row>
            ))}
          </RadioGroup>
        </Stack>

        <Row gap={3}>
          <Button variant="secondary" fullWidth onClick={onClose}>
            Keep it on
          </Button>
          <Button variant="danger" fullWidth onClick={handleConfirm}>
            Mark sold out
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}
