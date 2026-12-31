import type { ReactNode } from 'react'
import { Box, FieldLabel, Text } from '@servd/ui'

interface FieldProps {
  label: string
  htmlFor?: string
  /** Optional "(optional)" style hint shown beside the label. */
  hint?: string
  /** Optional help text under the control. */
  help?: string
  children: ReactNode
}

/**
 * One onboarding form field: label, control, optional help — with the design's exact **6px**
 * label→control gap (not a Stack token, which has no 1.5 step). Shared by the sign-up steps.
 */
export function Field({ label, htmlFor, hint, help, children }: Readonly<FieldProps>) {
  return (
    <div>
      <FieldLabel htmlFor={htmlFor} hint={hint}>
        {label}
      </FieldLabel>
      <Box style={{ height: 6 }} />
      {children}
      {help ? (
        <>
          <Box style={{ height: 6 }} />
          <Text size="body-sm" tone="text-muted">
            {help}
          </Text>
        </>
      ) : null}
    </div>
  )
}
