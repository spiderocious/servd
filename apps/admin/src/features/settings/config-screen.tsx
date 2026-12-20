import { useState } from 'react'
import {
  Box,
  Button,
  Divider,
  EmptyState,
  ErrorState,
  Input,
  QueryState,
  Row,
  Skeleton,
  Spacer,
  Stack,
  Switch,
  Text,
} from '@servd/ui'
import { Surface } from '../../widgets/surface'
import { useConfig, useSetFlag } from './api/use-settings'
import type { FlagView } from '../../api/types'

/**
 * Admin · Platform config.
 *
 * @figma-screen Admin · Platform config (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/settings/config
 *
 * The runtime flag/fee board: one row per flag, inline-edited by value shape — a boolean flag renders
 * a Switch (saves immediately), a number/text flag an Input with a Save button (saves on blur/submit).
 * Gated on `admin:config`.
 */
export function ConfigScreen() {
  const configQ = useConfig()

  return (
    <Stack gap={6}>
      <Text as="h1" size="display" weight="medium">
        Platform config
      </Text>

      <QueryState
        query={configQ}
        skeleton={
          <Surface padding={0}>
            <Stack>
              {[0, 1, 2, 3].map((i) => (
                <Box key={i}>
                  {i > 0 ? <Divider /> : null}
                  <Box px={5} py={4}>
                    <Skeleton height={44} />
                  </Box>
                </Box>
              ))}
            </Stack>
          </Surface>
        }
        error={(_err, retry) => (
          <ErrorState
            title="Couldn't load the platform config"
            message="Try again in a moment."
            onRetry={retry}
          />
        )}
        empty={<EmptyState title="No platform flags" message="There are no runtime flags to configure yet." />}
      >
        {(flags) => (
          <Surface padding={0}>
            <Stack>
              {flags.map((flag, i) => (
                <Box key={flag.key}>
                  {i > 0 ? <Divider /> : null}
                  <FlagRow flag={flag} />
                </Box>
              ))}
            </Stack>
          </Surface>
        )}
      </QueryState>
    </Stack>
  )
}

function isBooleanFlag(value: string): boolean {
  return value === 'true' || value === 'false'
}

function FlagRow({ flag }: { flag: FlagView }) {
  const setFlag = useSetFlag()

  if (isBooleanFlag(flag.value)) {
    return (
      <Box px={5} py={4}>
        <Row gap={4} align="center">
          <Stack gap={1}>
            <Text weight="medium">{flag.label}</Text>
            <Text size="body-sm" tone="text-muted">
              {flag.key}
            </Text>
          </Stack>
          <Spacer grow />
          <Switch
            checked={flag.value === 'true'}
            disabled={setFlag.isPending}
            onCheckedChange={(next) => setFlag.mutate({ key: flag.key, value: next ? 'true' : 'false' })}
            aria-label={flag.label}
          />
        </Row>
      </Box>
    )
  }

  return <ValueFlagRow flag={flag} />
}

function ValueFlagRow({ flag }: { flag: FlagView }) {
  const setFlag = useSetFlag()
  const [value, setValue] = useState(flag.value)
  const dirty = value !== flag.value
  const numeric = /^-?\d+$/.test(flag.value)

  function save() {
    if (!dirty) return
    setFlag.mutate({ key: flag.key, value })
  }

  return (
    <Box px={5} py={4}>
      <Row gap={4} align="center">
        <Stack gap={1}>
          <Text weight="medium">{flag.label}</Text>
          <Text size="body-sm" tone="text-muted">
            {flag.key}
          </Text>
        </Stack>
        <Spacer grow />
        <form
          onSubmit={(e) => {
            e.preventDefault()
            save()
          }}
          style={{ display: 'flex', gap: 8, alignItems: 'center' }}
        >
          <div style={{ width: 160 }}>
            <Input
              type={numeric ? 'number' : 'text'}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-label={flag.label}
            />
          </div>
          <Button type="submit" variant="secondary" disabled={!dirty} loading={setFlag.isPending}>
            Save
          </Button>
        </form>
      </Row>
    </Box>
  )
}
