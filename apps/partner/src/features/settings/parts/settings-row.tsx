import type { ReactNode } from 'react'
import { Responsive, Stack, Text } from '@servd/ui'

interface SettingsRowProps {
  title: string
  description?: string
  children: ReactNode
}

function Label({ title, description }: { title: string; description?: string }) {
  return (
    <Stack gap={1}>
      <Text size="base" weight="medium">
        {title}
      </Text>
      {description ? (
        <Text size="body-sm" tone="text-muted">
          {description}
        </Text>
      ) : null}
    </Stack>
  )
}

/**
 * One Settings section row: a label column (title + description) on the left and the controls on the
 * right, stacking on narrow screens. Matches the two-column Settings layout in the design.
 */
export function SettingsRow({ title, description, children }: Readonly<SettingsRowProps>) {
  return (
    <Responsive
      mobile={
        <Stack gap={3}>
          <Label title={title} description={description} />
          {children}
        </Stack>
      }
      desktop={
        <div style={{ display: 'grid', gridTemplateColumns: '300px minmax(0, 648px)', gap: 48, alignItems: 'start' }}>
          <Label title={title} description={description} />
          <div>{children}</div>
        </div>
      }
    />
  )
}
