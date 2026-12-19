import { Box, Checkbox, Divider, Row, Stack, Text } from '@servd/ui'
import {
  PERMISSION_GROUPS,
  PERMISSION_ICON,
  type PermissionId,
} from '../parts/permission-catalogue'

/**
 * The grouped permission matrix used by the role editor and role detail. Each group is a bordered
 * card: a header with a "select all" checkbox, then one row per permission (icon, name, description,
 * checkbox). Read-only mode dims the card and disables every control.
 */
export function PermissionTables({
  value,
  onChange,
  readOnly,
}: {
  value: PermissionId[]
  onChange?: (next: PermissionId[]) => void
  readOnly?: boolean
}) {
  const on = new Set(value)
  const setMany = (ids: PermissionId[], enabled: boolean) => {
    const next = new Set(on)
    ids.forEach((id) => (enabled ? next.add(id) : next.delete(id)))
    onChange?.(
      PERMISSION_GROUPS.flatMap((g) => g.permissions.map((p) => p.id)).filter((id) => next.has(id)),
    )
  }

  return (
    <Stack gap={4}>
      {PERMISSION_GROUPS.map((g) => {
        const ids = g.permissions.map((p) => p.id)
        const count = ids.filter((id) => on.has(id)).length
        const all = count === ids.length
        return (
          <Box
            key={g.id}
            border="border"
            radius="card"
            bg="panel"
            style={{ overflow: 'hidden', opacity: readOnly ? 0.6 : 1 }}
            role="group"
            aria-label={g.name}
          >
            <Box bg="page" px={5} py={3}>
              <Row gap={4} align="center">
                <Text weight="semibold" size="sm" style={{ flex: 1, minWidth: 0 }}>
                  {g.name}
                </Text>
                <Checkbox
                  checked={all}
                  disabled={readOnly}
                  aria-label={`All ${g.name.toLowerCase()} permissions`}
                  onChange={() => setMany(ids, !all)}
                />
              </Row>
            </Box>
            {g.permissions.map((p) => {
              const Icon = PERMISSION_ICON[p.id]
              return (
                <Box key={p.id}>
                  <Divider />
                  <Box px={5} py={3}>
                    <Row gap={4} align="center">
                      <Row gap={2} align="center" style={{ flex: 1, minWidth: 0 }}>
                        <Box style={{ flexShrink: 0, color: 'var(--color-text-muted)', display: 'flex' }}>
                          <Icon size={16} />
                        </Box>
                        <Stack style={{ minWidth: 0 }}>
                          <Text weight="medium" size="sm">
                            {p.name}
                          </Text>
                          <Text size="sm" tone="text-muted">
                            {p.description}
                          </Text>
                        </Stack>
                      </Row>
                      <Checkbox
                        checked={on.has(p.id)}
                        disabled={readOnly}
                        aria-label={p.name}
                        onChange={(e) => setMany([p.id], e.target.checked)}
                      />
                    </Row>
                  </Box>
                </Box>
              )
            })}
          </Box>
        )
      })}
    </Stack>
  )
}
