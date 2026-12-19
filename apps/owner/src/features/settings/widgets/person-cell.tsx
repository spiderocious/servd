import { Avatar, Row, Stack, Text } from '@servd/ui'

type AvatarTone = 'brand' | 'green' | 'pink' | 'neutral'
const TONES: AvatarTone[] = ['green', 'pink', 'brand', 'neutral']

/** A stable avatar tone derived from an id, so it never changes on refetch. */
export function toneForId(id: string): AvatarTone {
  let hash = 0
  for (let i = 0; i < id.length; i += 1) hash = (hash * 31 + id.charCodeAt(i)) >>> 0
  return TONES[hash % TONES.length]!
}

/** Avatar + name over a muted sub-line — used in Staff and Audit rows. */
export function PersonCell({
  name,
  sub,
  tone,
}: {
  name: string
  sub: string
  tone: AvatarTone
}) {
  return (
    <Row gap={2} align="center" style={{ minWidth: 0 }}>
      <Avatar name={name} tone={tone} size="sm" />
      <Stack gap={1} style={{ minWidth: 0, gap: 0 }}>
        <Text size="sm" weight="medium" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', lineHeight: 1.3 }}>
          {name}
        </Text>
        <Text size="body-sm" tone="text-muted" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', lineHeight: 1.3 }}>
          {sub}
        </Text>
      </Stack>
    </Row>
  )
}
