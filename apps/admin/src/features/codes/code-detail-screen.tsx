import { useNavigate, useParams } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Banner, ErrorState, Grid, Row, Skeleton, Stack, Text } from '@servd/ui'
import { ArrowLeft } from '@icons'
import { Surface } from '../../widgets/surface'
import { useCode } from './api/use-codes'
import { SeverityBadge } from './widgets/severity-badge'

/**
 * Admin · Trace a code.
 *
 * @figma-screen Admin · Trace-a-code (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/codes/:code
 *
 * Resolves a single `SV-…` identity to its full registry entry — the message, message key, severity,
 * and the HTTP status it maps to (distinct from the code, per the backend's code-system rule).
 */
export function CodeDetailScreen() {
  const { code } = useParams<{ code: string }>()
  const navigate = useNavigate()
  const codeQ = useCode(code)
  const { data } = codeQ

  return (
    <Stack gap={6}>
      <button
        type="button"
        onClick={() => navigate(ROUTES.ADMIN.CODES.absPath)}
        style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', alignSelf: 'flex-start' }}
      >
        <Row gap={2} align="center">
          <ArrowLeft size={16} />
          <Text size="body-sm" tone="text-muted">
            Back to codes
          </Text>
        </Row>
      </button>

      {codeQ.isPending ? (
        <Stack gap={5}>
          <Skeleton height={36} width="50%" />
          <Skeleton height={160} />
        </Stack>
      ) : codeQ.isError || !data ? (
        <ErrorState
          title={`No code found for "${code}"`}
          message="It may not exist, or the registry couldn't be reached. Try again."
          onRetry={() => codeQ.refetch()}
        />
      ) : (
        <Stack gap={5}>
          <Row gap={3} align="center">
            <Text as="h1" size="display" weight="medium" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {data.identity}
            </Text>
            <SeverityBadge severity={data.severity} />
          </Row>

          <Surface>
            <Grid cols={{ base: 1, md: 2 }} gap={5}>
              <Field label="Message">{data.message}</Field>
              <Field label="Message key">{data.messageKey}</Field>
              <Field label="Severity">{data.severity}</Field>
              <Field label="HTTP status">{String(data.httpStatus)}</Field>
            </Grid>
          </Surface>

          <Banner
            type="info"
            message="The code identity is stable and distinct from the HTTP status — branch on the code, not the status."
          />
        </Stack>
      )}
    </Stack>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Stack gap={1}>
      <Text size="body-sm" tone="text-muted">
        {label}
      </Text>
      <Text>{children}</Text>
    </Stack>
  )
}
