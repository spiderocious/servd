import { useState } from 'react'
import {
  Badge,
  Banner,
  Box,
  ConfirmDialog,
  Divider,
  EmptyState,
  ErrorState,
  QueryState,
  Row,
  Select,
  Skeleton,
  Spacer,
  Stack,
  Text,
} from '@servd/ui'
import { Surface } from '../../widgets/surface'
import { useProviders, useSwitchProvider } from './api/use-settings'
import type { ProviderView } from '../../api/types'

/**
 * Admin · Providers.
 *
 * @figma-screen Admin · Providers (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/settings/providers
 *
 * One row per payment capability (card / transfer / payout) showing the active implementation and the
 * available alternatives. Switching the active provider is platform-wide and sensitive, so it goes
 * through a ConfirmDialog. Gated on `admin:providers`.
 */
export function ProvidersScreen() {
  const providersQ = useProviders()

  return (
    <Stack gap={6}>
      <Text as="h1" size="display" weight="medium">
        Providers
      </Text>

      <Banner
        type="info"
        message="Provider selection is global — one active implementation per capability, platform-wide. A switch takes effect for every business."
      />

      <QueryState
        query={providersQ}
        skeleton={
          <Surface padding={0}>
            <Stack>
              {[0, 1, 2].map((i) => (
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
          <ErrorState title="Couldn't load providers" message="Try again in a moment." onRetry={retry} />
        )}
        empty={<EmptyState title="No providers" message="No payment capabilities are configured yet." />}
      >
        {(providers) => (
          <Surface padding={0}>
            <Stack>
              {providers.map((p, i) => (
                <Box key={p.capability}>
                  {i > 0 ? <Divider /> : null}
                  <ProviderRow provider={p} />
                </Box>
              ))}
            </Stack>
          </Surface>
        )}
      </QueryState>
    </Stack>
  )
}

function ProviderRow({ provider }: { provider: ProviderView }) {
  const switchProvider = useSwitchProvider()
  const [pending, setPending] = useState<string | null>(null)

  function onPick(name: string) {
    if (name === provider.active) return
    setPending(name)
  }

  function confirm() {
    if (!pending) return
    switchProvider.mutate(
      { capability: provider.capability, name: pending },
      { onSuccess: () => setPending(null) },
    )
  }

  return (
    <Box px={5} py={4}>
      <Row gap={4} align="center">
        <Stack gap={2}>
          <Row gap={2} align="center">
            <Text weight="medium">{titleCase(provider.capability)}</Text>
            <Badge variant="brand" size="sm">
              {provider.active}
            </Badge>
          </Row>
          <Text size="body-sm" tone="text-muted">
            {provider.available.length} provider{provider.available.length === 1 ? '' : 's'} available
          </Text>
        </Stack>
        <Spacer grow />
        <div style={{ width: 180 }}>
          <Select value={provider.active} onChange={(e) => onPick(e.target.value)} aria-label={`${provider.capability} provider`}>
            {provider.available.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
        </div>
      </Row>

      <ConfirmDialog
        open={pending !== null}
        title={`Switch ${provider.capability} provider?`}
        description={`This makes "${pending}" the active ${provider.capability} provider for every business on the platform, effective immediately.`}
        confirmLabel={`Switch to ${pending ?? ''}`}
        cancelLabel="Cancel"
        danger
        loading={switchProvider.isPending}
        onConfirm={confirm}
        onCancel={() => setPending(null)}
      />
    </Box>
  )
}

function titleCase(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
