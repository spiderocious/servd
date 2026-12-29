import { useState } from 'react'
import { ApiError } from '@servd/core'
import { Box, Button, Drawer, FormField, Grid, Input, Modal, QrCode, Row, Spacer, Stack, Text, useToast } from '@servd/ui'
import { useAuth } from '@servd/api'
import { useBusinessProfile, usePreferences } from '../api/use-business'
import {
  useChangePassword,
  useDeleteBusiness,
  useDisableTotp,
  useEnrolTotp,
  useRegenerateBackupCodes,
  useRevokeOtherSessions,
  useRevokeSession,
  useSessions,
  useTwoFactor,
  useVerifyTotp,
} from '../api/use-account'
import type { SessionView } from '../types/account'
import { SettingsSection, ToggleCard, ToggleRow } from '../widgets/settings-chrome'

const PW_MIN = 10

/** Pull a field-level message off an ApiError (e.g. the confirm-name mismatch), else its message. */
function fieldError(err: unknown, field: string): string | null {
  if (err instanceof ApiError) return err.fields?.[field] ?? err.message
  return err instanceof Error ? err.message : null
}

/** "2 hours ago" / "3 days ago" / "just now" from an ISO timestamp. */
function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const m = Math.round(diff / 60_000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} hour${h === 1 ? '' : 's'} ago`
  const d = Math.round(h / 24)
  return `${d} day${d === 1 ? '' : 's'} ago`
}

/** device · location · person · when — each clause dropped when its field is null. */
function sessionMeta(s: SessionView): string {
  const when = s.current ? 'This device' : timeAgo(s.lastUsedAt)
  return [s.location, s.userName, when].filter(Boolean).join(' · ')
}

export function SecurityTab() {
  const { toast } = useToast()
  const { logout } = useAuth()
  const businessQ = useBusinessProfile()
  const businessName = businessQ.data?.name ?? 'your restaurant'

  const twoFactorQ = useTwoFactor()
  const sessionsQ = useSessions()
  const twoFactor = twoFactorQ.data

  const changePassword = useChangePassword()
  const enrolTotp = useEnrolTotp()
  const verifyTotp = useVerifyTotp()
  const disableTotp = useDisableTotp()
  const regenCodes = useRegenerateBackupCodes()
  const revokeSession = useRevokeSession()
  const revokeOthers = useRevokeOtherSessions()
  const deleteBusiness = useDeleteBusiness()

  // ── Password ───────────────────────────────────────────────────────────────────────────────────
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [pwTried, setPwTried] = useState(false)
  const localPwError =
    pw.next.length < PW_MIN
      ? `Use at least ${PW_MIN} characters`
      : pw.next !== pw.confirm
        ? "The passwords don't match"
        : null
  // A server rejection (e.g. wrong current password) takes over once we've tried.
  const serverPwError = changePassword.error ? fieldError(changePassword.error, 'currentPassword') : null

  function updatePassword() {
    setPwTried(true)
    if (localPwError) return
    changePassword.mutate(
      { currentPassword: pw.current, newPassword: pw.next },
      {
        onSuccess: () => {
          setPw({ current: '', next: '', confirm: '' })
          setPwTried(false)
          toast('Password updated', 'success')
        },
        onError: (err) => toast(fieldError(err, 'currentPassword') ?? 'Could not update password', 'error'),
      },
    )
  }

  // ── Two-step verification (TOTP enrol → verify) ──────────────────────────────────────────────────
  const [enrolOpen, setEnrolOpen] = useState(false)
  const [enrolSecret, setEnrolSecret] = useState<string | null>(null)
  const [enrolUri, setEnrolUri] = useState<string | null>(null)
  // Manual-key entry is the fallback for when the QR can't be scanned (e.g. setting up on the same
  // phone). Collapsed by default so the QR is the primary path.
  const [showKey, setShowKey] = useState(false)
  const [verifyCode, setVerifyCode] = useState('')
  const [codesOpen, setCodesOpen] = useState(false)
  const [shownCodes, setShownCodes] = useState<string[]>([])

  function beginEnrol() {
    enrolTotp.mutate(undefined, {
      onSuccess: (res) => {
        setEnrolSecret(res.secret)
        setEnrolUri(res.otpauthUri)
        setShowKey(false)
        setVerifyCode('')
        setEnrolOpen(true)
      },
      onError: () => toast('Could not start two-step setup', 'error'),
    })
  }

  function closeEnrol() {
    setEnrolOpen(false)
    setEnrolSecret(null)
    setEnrolUri(null)
    setShowKey(false)
  }

  function confirmEnrol() {
    verifyTotp.mutate(verifyCode.trim(), {
      onSuccess: (res) => {
        closeEnrol()
        setShownCodes(res.codes)
        setCodesOpen(true)
        toast('Two-step verification is on', 'success')
      },
      onError: (err) => toast(fieldError(err, 'code') ?? 'That code did not work', 'error'),
    })
  }

  function toggleTotp(on: boolean) {
    if (on) {
      beginEnrol()
    } else {
      disableTotp.mutate(undefined, {
        onSuccess: () => toast('Two-step verification turned off', 'info'),
        onError: () => toast('Could not turn off two-step', 'error'),
      })
    }
  }

  function showNewBackupCodes() {
    regenCodes.mutate(undefined, {
      onSuccess: (res) => {
        setShownCodes(res.codes)
        setCodesOpen(true)
      },
      onError: () => toast('Could not generate backup codes', 'error'),
    })
  }

  // ── Staff & register toggles — business-wide prefs on /owner/business/settings (#30). Rendered
  // here per Figma; bound to the shared preferences object. Storage is live; the enforcement
  // (refund gate / idle lock / new-device email) is a documented backend fast-follow. ─────────────
  const prefsCtl = usePreferences()
  const { prefs } = prefsCtl
  function saveRegister(patch: Partial<typeof prefs>, label: string) {
    prefsCtl.savePatch(patch, {
      onSuccess: () => toast(`${label} saved`, 'success'),
      onError: () => toast(`Could not save ${label.toLowerCase()}`, 'error'),
    })
  }

  // ── Delete restaurant ────────────────────────────────────────────────────────────────────────────
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [confirmName, setConfirmName] = useState('')
  const confirmError = deleteBusiness.error ? fieldError(deleteBusiness.error, 'confirmName') : null

  function confirmDelete() {
    deleteBusiness.mutate(
      { confirmName: confirmName.trim() },
      {
        onSuccess: () => {
          setDeleteOpen(false)
          setConfirmName('')
          toast('Your restaurant has been closed. Signing you out…', 'info')
          // The backend revoked every session; sign out and bounce to login.
          setTimeout(() => logout(), 1200)
        },
        // Error stays on the confirm input via `confirmError`; no toast needed for the mismatch.
      },
    )
  }

  const sessions = sessionsQ.data ?? []
  const otherCount = sessions.filter((s) => !s.current).length

  return (
    <Stack>
      <SettingsSection divider={false} title="Password" description="Choose a strong password you don't use elsewhere.">
        <FormField label="Current password" htmlFor="sec-current" error={serverPwError ?? undefined}>
          <Input
            id="sec-current"
            type="password"
            autoComplete="current-password"
            value={pw.current}
            onChange={(e) => setPw((p) => ({ ...p, current: e.target.value }))}
          />
        </FormField>
        <Row gap={3} style={{ flexWrap: 'wrap' }}>
          <FormField
            label="New password"
            htmlFor="sec-new"
            error={pwTried && localPwError ? localPwError : undefined}
          >
            <Input
              id="sec-new"
              type="password"
              autoComplete="new-password"
              placeholder={`At least ${PW_MIN} characters`}
              value={pw.next}
              onChange={(e) => setPw((p) => ({ ...p, next: e.target.value }))}
            />
          </FormField>
          <FormField label="Confirm new password" htmlFor="sec-confirm">
            <Input
              id="sec-confirm"
              type="password"
              autoComplete="new-password"
              placeholder="Type it again"
              value={pw.confirm}
              onChange={(e) => setPw((p) => ({ ...p, confirm: e.target.value }))}
            />
          </FormField>
        </Row>
        <Box>
          <Button variant="primary" onClick={updatePassword} loading={changePassword.isPending}>
            Update password
          </Button>
        </Box>
      </SettingsSection>

      <SettingsSection
        title="Two-step verification"
        description="Ask for a code from your phone when you sign in on a new device."
      >
        <ToggleCard>
          <ToggleRow
            title="Authenticator app"
            description={
              twoFactor?.enabled
                ? `Turned on${twoFactor.app ? ` · ${twoFactor.app}` : ''}`
                : 'Use an app like Google Authenticator'
            }
            checked={!!twoFactor?.enabled}
            onCheckedChange={toggleTotp}
            disabled={twoFactorQ.isLoading || enrolTotp.isPending || disableTotp.isPending}
            extra={
              twoFactor?.enabled ? (
                <Button variant="secondary" onClick={showNewBackupCodes} loading={regenCodes.isPending}>
                  Backup codes
                </Button>
              ) : null
            }
          />
        </ToggleCard>
        {twoFactor?.enabled && twoFactor.backupCodesRemaining <= 2 ? (
          <Text size="sm" tone="text-muted">
            {twoFactor.backupCodesRemaining} backup code
            {twoFactor.backupCodesRemaining === 1 ? '' : 's'} left — generate a new set to be safe.
          </Text>
        ) : null}
      </SettingsSection>

      <SettingsSection title="Staff and register" description="Rules for staff who sign in with a passcode.">
        <ToggleCard>
          <ToggleRow
            title="Manager approval for refunds"
            description="A manager enters their passcode to approve any refund"
            checked={prefs.managerApprovalForRefunds}
            onCheckedChange={(v) => saveRegister({ managerApprovalForRefunds: v }, 'Refund approval')}
            disabled={prefsCtl.isLoading || prefsCtl.isSaving}
          />
          <ToggleRow
            title="Lock register when idle"
            description="Locks after 5 minutes without activity"
            checked={prefs.lockRegisterWhenIdle}
            onCheckedChange={(v) => saveRegister({ lockRegisterWhenIdle: v }, 'Idle lock')}
            disabled={prefsCtl.isLoading || prefsCtl.isSaving}
          />
          <ToggleRow
            title="New device alerts"
            description="Email the owner when a staff passcode is used on a new device"
            checked={prefs.newDeviceAlerts}
            onCheckedChange={(v) => saveRegister({ newDeviceAlerts: v }, 'New device alerts')}
            disabled={prefsCtl.isLoading || prefsCtl.isSaving}
          />
        </ToggleCard>
      </SettingsSection>

      <SettingsSection title="Signed-in devices" description="Sign out of anything you don't recognise.">
        <ToggleCard>
          {sessionsQ.isLoading ? (
            <Box px={4} py={3}>
              <Text size="sm" tone="text-muted">
                Loading your sessions…
              </Text>
            </Box>
          ) : sessions.length === 0 ? (
            <Box px={4} py={3}>
              <Text size="sm" tone="text-muted">
                No active sessions.
              </Text>
            </Box>
          ) : (
            sessions.map((s) => (
              <Box key={s.id} px={4} py={3}>
                <Row gap={3} align="center">
                  <Stack style={{ flex: 1, minWidth: 0 }}>
                    <Text weight="medium">{s.deviceLabel ?? 'Unknown device'}</Text>
                    <Text size="sm" tone="text-muted">
                      {sessionMeta(s)}
                    </Text>
                  </Stack>
                  {s.current ? (
                    <Text size="sm" tone="text-link">
                      This device
                    </Text>
                  ) : (
                    <Button
                      variant="ghost"
                      onClick={() =>
                        revokeSession.mutate(s.id, {
                          onSuccess: () => toast(`Signed out of ${s.deviceLabel ?? 'that device'}`, 'info'),
                          onError: () => toast('Could not sign out that device', 'error'),
                        })
                      }
                    >
                      Sign out
                    </Button>
                  )}
                </Row>
              </Box>
            ))
          )}
        </ToggleCard>
        <Box>
          <Button
            variant="secondary"
            disabled={otherCount === 0}
            loading={revokeOthers.isPending}
            onClick={() =>
              revokeOthers.mutate(undefined, {
                onSuccess: () => toast('Signed out of all other devices', 'info'),
                onError: () => toast('Could not sign out the other devices', 'error'),
              })
            }
          >
            Sign out of all other devices
          </Button>
        </Box>
      </SettingsSection>

      <SettingsSection
        title="Delete restaurant"
        description="Closes your restaurant and signs you out everywhere. Your menus, staff, QR codes and sales history stop working."
      >
        <Box>
          <Button variant="danger" onClick={() => setDeleteOpen(true)}>
            Delete restaurant account
          </Button>
        </Box>
      </SettingsSection>

      {/* ── Enrol TOTP: scan the QR (or enter the key), then confirm a code. A side drawer (bottom
          sheet on phone) per note-2 #33 — Drawer owns the responsive anchor. ── */}
      <Drawer open={enrolOpen} title="Set up two-step verification" onClose={closeEnrol}>
        <Stack gap={5}>
          <Text tone="text-muted">
            In your authenticator app (Google Authenticator, Authy, 1Password…), add a new account by
            scanning this QR code. Then enter the 6-digit code it shows.
          </Text>

          {enrolUri ? (
            <Box bg="panel" border="border" radius="card" p={5}>
              <Stack gap={3} align="center">
                {/* White plate keeps the code dark-on-light so it scans on any theme. */}
                <Box
                  radius="card"
                  style={{ backgroundColor: '#ffffff', padding: 12, lineHeight: 0 }}
                >
                  <QrCode value={enrolUri} size={184} label="Scan to set up two-step verification" />
                </Box>
                <Text size="sm" tone="text-muted" align="center">
                  Point your authenticator app&rsquo;s camera at this code.
                </Text>
              </Stack>
            </Box>
          ) : null}

          {/* Second option: manual setup key, for when the QR can't be scanned (e.g. same-device). */}
          {enrolSecret ? (
            <Stack gap={2}>
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                style={{
                  font: 'inherit',
                  color: 'var(--color-text-link)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  alignSelf: 'flex-start',
                }}
                aria-expanded={showKey}
              >
                {showKey ? 'Hide setup key' : "Can't scan? Enter the key manually"}
              </button>
              {showKey ? (
                <Box bg="page" radius="card" p={4}>
                  <Stack gap={2}>
                    <Text
                      align="center"
                      style={{ fontVariantNumeric: 'tabular-nums', letterSpacing: '0.12em', wordBreak: 'break-all' }}
                    >
                      {enrolSecret}
                    </Text>
                    <Row gap={2}>
                      <Spacer grow />
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          void navigator.clipboard?.writeText(enrolSecret)
                          toast('Setup key copied', 'success')
                        }}
                      >
                        Copy key
                      </Button>
                      <Spacer grow />
                    </Row>
                  </Stack>
                </Box>
              ) : null}
            </Stack>
          ) : null}

          <FormField label="6-digit code" htmlFor="sec-totp-code">
            <Input
              id="sec-totp-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="123456"
              value={verifyCode}
              onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            />
          </FormField>

          <Row gap={2}>
            <Spacer grow />
            <Button variant="secondary" onClick={closeEnrol}>
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={verifyCode.length !== 6}
              loading={verifyTotp.isPending}
              onClick={confirmEnrol}
            >
              Turn on
            </Button>
          </Row>
        </Stack>
      </Drawer>

      {/* ── Backup codes: shown once after enrol or regenerate ── */}
      <Modal open={codesOpen} title="Backup codes" onClose={() => setCodesOpen(false)}>
        <Stack gap={4}>
          <Text tone="text-muted">
            Use one of these if you lose your phone. Each code works once. Save them somewhere safe —
            you won't see them again.
          </Text>
          <Box bg="page" radius="card" p={4}>
            <Grid cols={2} gap={2}>
              {shownCodes.map((c) => (
                <Text key={c} style={{ fontVariantNumeric: 'tabular-nums', letterSpacing: '0.04em' }}>
                  {c}
                </Text>
              ))}
            </Grid>
          </Box>
          <Row gap={2}>
            <Spacer grow />
            <Button
              variant="secondary"
              onClick={() => {
                void navigator.clipboard?.writeText(shownCodes.join('\n'))
                toast('Backup codes copied', 'success')
              }}
            >
              Copy codes
            </Button>
            <Button variant="primary" onClick={() => setCodesOpen(false)}>
              Done
            </Button>
          </Row>
        </Stack>
      </Modal>

      {/* ── Delete restaurant: type-the-name-to-confirm soft close ── */}
      <Modal
        open={deleteOpen}
        title={`Delete ${businessName}?`}
        onClose={() => {
          setDeleteOpen(false)
          setConfirmName('')
        }}
      >
        <Stack gap={4}>
          <Text tone="text-muted">
            This closes all branches, staff accounts, your menus, QR codes and sales history, and signs
            you out everywhere. Guests won&apos;t be able to order from your tables. We keep your data
            for now, but there&apos;s no self-service way to reopen — you&apos;d need to contact us.
          </Text>
          <FormField
            label={`Type ${businessName} to confirm`}
            htmlFor="sec-delete"
            error={confirmError ?? undefined}
          >
            <Input
              id="sec-delete"
              value={confirmName}
              onChange={(e) => setConfirmName(e.target.value)}
              autoComplete="off"
            />
          </FormField>
          <Row gap={2}>
            <Spacer grow />
            <Button
              variant="secondary"
              onClick={() => {
                setDeleteOpen(false)
                setConfirmName('')
              }}
            >
              Keep my restaurant
            </Button>
            <Button
              variant="danger"
              disabled={confirmName.trim().length === 0}
              loading={deleteBusiness.isPending}
              onClick={confirmDelete}
            >
              Delete restaurant
            </Button>
          </Row>
        </Stack>
      </Modal>
    </Stack>
  )
}
