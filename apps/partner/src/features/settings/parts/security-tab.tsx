import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import {
  Badge,
  Box,
  Button,
  ConfirmDialog,
  Divider,
  QueryState,
  Row,
  Spacer,
  Stack,
  Switch,
  Text,
  useToast,
} from '@servd/ui'
import { usePartnerAuth } from '../../../app/partner-auth'
import { usePinStatus } from '../../payouts/api/use-payouts'
import {
  useSecurity,
  useSetLoginAlerts,
  useDevices,
  useSignOutDevice,
  useSignOutOtherDevices,
  useCloseAccount,
} from '../api/use-settings'
import { InlinePinForm } from './inline-pin-form'
import { TwoFactorDialog } from './two-factor-dialog'
import { DisableTwoFactorDialog } from './disable-two-factor-dialog'
import { SettingsRow } from './settings-row'
import type { Device } from '../../../api/types'

/** Settings → Security: payout PIN, two-step verification, login alerts, signed-in devices, close account. */
export function SecurityTab() {
  const { toast } = useToast()
  const navigate = useNavigate()
  const { signOut } = usePartnerAuth()
  const securityQ = useSecurity()
  const pinQ = usePinStatus()
  const devicesQ = useDevices()
  const setAlerts = useSetLoginAlerts()
  const signOutDevice = useSignOutDevice()
  const signOutOthers = useSignOutOtherDevices()
  const closeAccount = useCloseAccount()

  const [twoFaOpen, setTwoFaOpen] = useState(false)
  const [disableOpen, setDisableOpen] = useState(false)
  const [closeOpen, setCloseOpen] = useState(false)

  const twoFactorOn = securityQ.data?.twoFactorEnabled ?? false

  function toggleTwoFactor(on: boolean) {
    if (on) setTwoFaOpen(true)
    else setDisableOpen(true)
  }

  function onClose() {
    closeAccount.mutate(undefined, {
      onSuccess: () => {
        toast('Your partner account is closed.', 'info')
        signOut()
        navigate(ROUTES.PARTNER.LOGIN.absPath)
      },
      onError: () => toast('Could not close your account.', 'error'),
    })
  }

  return (
    <Stack gap={5}>
      <SettingsRow title="Payout PIN" description={pinChangedLabel(pinQ.data?.changedAt)}>
        <InlinePinForm hasPin={pinQ.data?.hasPin ?? false} />
      </SettingsRow>

      <Divider />

      <SettingsRow title="Two-step verification" description="Ask for a code from your authenticator app when you log in on a new device.">
        <Stack gap={3}>
          {!twoFactorOn ? (
            <Box style={{ padding: 12 }} radius="card" bg="warning-bg">
              <Text size="sm">Two-step verification is off. Turn it on to protect your payouts if someone gets into your email.</Text>
            </Box>
          ) : null}
          <Box style={{ padding: 16 }} radius="card" border="border">
            <Row gap={3} align="center">
              <Stack gap={1}>
                <Text weight="medium">Authenticator app</Text>
                <Text size="sm" tone="text-muted">
                  {twoFactorOn ? 'On. Use your authenticator app at sign-in.' : 'Not set up. Use Google Authenticator, Microsoft Authenticator or Authy.'}
                </Text>
              </Stack>
              <Spacer grow />
              <Switch checked={twoFactorOn} onCheckedChange={toggleTwoFactor} aria-label="Authenticator app" />
            </Row>
          </Box>
        </Stack>
      </SettingsRow>

      <Divider />

      <SettingsRow title="Login alerts" description={`Sent to ${securityEmail(securityQ.data?.loginAlerts)}.`}>
        <Box style={{ padding: 16 }} radius="card" border="border">
          <Row gap={3} align="center">
            <Stack gap={1}>
              <Text weight="medium">New device alerts</Text>
              <Text size="sm" tone="text-muted">
                Email me when my account is used on a new device
              </Text>
            </Stack>
            <Spacer grow />
            <Switch
              checked={securityQ.data?.loginAlerts ?? false}
              onCheckedChange={(v) =>
                setAlerts.mutate(v, { onError: () => toast('Could not update login alerts.', 'error') })
              }
              aria-label="New device alerts"
            />
          </Row>
        </Box>
      </SettingsRow>

      <Divider />

      <SettingsRow title="Signed-in devices" description="Sign out of anything you don’t recognise.">
        <QueryState query={devicesQ} skeleton={<Box p={6} radius="card" border="border" />}>
          {(devices: Device[]) => (
            <Stack gap={3}>
              <Box style={{ padding: 0 }} radius="card" border="border">
                {devices.map((d, i) => (
                  <Box key={d.id}>
                    {i > 0 ? <Divider /> : null}
                    <Box style={{ padding: 16 }}>
                      <Row gap={3} align="center">
                        <Stack gap={1}>
                          <Text weight="medium">{d.label}</Text>
                          <Text size="sm" tone="text-muted">
                            {deviceMeta(d)}
                          </Text>
                        </Stack>
                        <Spacer grow />
                        {d.current ? (
                          <Badge variant="brand" size="sm">
                            This device
                          </Badge>
                        ) : (
                          <Button
                            variant="ghost"
                            onClick={() => signOutDevice.mutate(d.id, { onError: () => toast('Could not sign out that device.', 'error') })}
                          >
                            Sign out
                          </Button>
                        )}
                      </Row>
                    </Box>
                  </Box>
                ))}
              </Box>
              {devices.length > 1 ? (
                <Row>
                  <Button
                    variant="secondary"
                    onClick={() => signOutOthers.mutate(undefined, { onSuccess: () => toast('Signed out of other devices', 'success') })}
                  >
                    Sign out of all other devices
                  </Button>
                </Row>
              ) : null}
            </Stack>
          )}
        </QueryState>
      </SettingsRow>

      <Divider />

      <SettingsRow title="Close account" description="Your referral link stops working and you stop earning. Withdraw your balance first. This can’t be undone.">
        <Row>
          <Button variant="danger" onClick={() => setCloseOpen(true)}>
            Close partner account
          </Button>
        </Row>
      </SettingsRow>

      <TwoFactorDialog open={twoFaOpen} onClose={() => setTwoFaOpen(false)} />
      <DisableTwoFactorDialog open={disableOpen} onClose={() => setDisableOpen(false)} />

      <ConfirmDialog
        open={closeOpen}
        title="Close your partner account?"
        description="Your referral link stops working and you stop earning. Withdraw your balance first. This can’t be undone."
        confirmLabel="Close account"
        cancelLabel="Keep account"
        danger
        loading={closeAccount.isPending}
        onConfirm={() => {
          setCloseOpen(false)
          onClose()
        }}
        onCancel={() => setCloseOpen(false)}
      />
    </Stack>
  )
}

function pinChangedLabel(changedAt: string | undefined): string {
  if (!changedAt) return 'Asked every time you request a payout.'
  return `Asked every time you request a payout. Last changed ${new Date(changedAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}.`
}

function securityEmail(_loginAlerts: boolean | undefined): string {
  return 'your login email'
}

function deviceMeta(d: Device): string {
  const where = d.location || ''
  const when = relativeTime(d.lastUsedAt)
  return [where, when].filter(Boolean).join(' · ')
}

function relativeTime(iso: string): string {
  const then = new Date(iso).getTime()
  const mins = Math.round((Date.now() - then) / 60000)
  if (mins < 2) return 'Active now'
  if (mins < 60) return `${mins} minutes ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`
  const days = Math.round(hours / 24)
  return `${days} day${days === 1 ? '' : 's'} ago`
}
