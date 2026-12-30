import type { ReactNode } from 'react'
import { Row, Spacer, Stack, Text, useBreakpoint } from '@servd/ui'
import { FinanceTabs } from './finance-tabs'

/**
 * The shared head of every Finance tab (Figma Finance › Overview / Payouts / Payout accounts): the "Finance" title
 * with its page actions on the right, a one-line description, then the section tabs UNDER it. Phone stacks the
 * actions beneath the title.
 */
export function FinanceHeader({
  title = 'Finance',
  description,
  actions,
}: Readonly<{ title?: string; description: string; actions?: ReactNode }>) {
  const isPhone = useBreakpoint() === 'base'
  return (
    <Stack gap={5}>
      {isPhone ? (
        <Stack gap={4}>
          <Text as="h1" size="display" weight="medium">
            {title}
          </Text>
          {actions ? (
            <Row gap={3} align="center">
              {actions}
            </Row>
          ) : null}
        </Stack>
      ) : (
        <Row gap={3} align="center">
          <Text as="h1" size="display" weight="medium">
            {title}
          </Text>
          <Spacer grow />
          {actions}
        </Row>
      )}
      <Text size="body-lg" tone="text-muted">
        {description}
      </Text>
      <FinanceTabs />
    </Stack>
  )
}
