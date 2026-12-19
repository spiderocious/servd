import { useEffect, useState } from 'react'
import { Box, Checkbox, FormField, Input, Select, Spinner, Stack, Text, useToast } from '@servd/ui'
import { Monitor, Moon, Sun } from '@icons'
import { useTheme } from '../../../app/theme/theme-provider'
import { useSaveSettings, useSettings } from '../api/use-business'
import { DEFAULT_PREFS, mergePrefs, type OwnerPrefs } from '../parts/preferences'
import { FormActions, SettingsSection, ToggleCard, ToggleRow } from '../widgets/settings-chrome'

type Mode = 'light' | 'system' | 'dark'

const MODES: { id: Mode; label: string; Icon: typeof Sun }[] = [
  { id: 'light', label: 'Light mode', Icon: Sun },
  { id: 'system', label: 'System mode', Icon: Monitor },
  { id: 'dark', label: 'Dark mode', Icon: Moon },
]

const TIPS = [5, 10, 15]

// The full flat object lives in parts/preferences.ts; this tab renders a subset but carries the WHOLE
// object through save so the register/tax keys other tabs own are never dropped.
const INITIAL = DEFAULT_PREFS

type Prefs = OwnerPrefs

const EMAILS: { key: keyof Prefs['emails']; title: string; description?: string }[] = [
  { key: 'daily', title: 'Daily sales summary', description: 'Every morning at 7am' },
  { key: 'weekly', title: 'Weekly report', description: 'Mondays, with best and lowest sellers' },
  { key: 'payouts', title: 'Payouts', description: 'When money is sent to your bank' },
  { key: 'news', title: 'Product news from Servd' },
]

function resolveSystem(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function PreferencesTab() {
  const { toast } = useToast()
  const { theme, setTheme } = useTheme()
  const settingsQ = useSettings()
  const saveSettings = useSaveSettings()

  const [mode, setMode] = useState<Mode>(
    () => (localStorage.getItem('servd-theme-mode') as Mode | null) ?? theme,
  )
  const [prefs, setPrefs] = useState<Prefs>(INITIAL)
  const [saved, setSaved] = useState<Prefs>(INITIAL)

  useEffect(() => {
    if (!settingsQ.data) return
    const merged = mergePrefs(settingsQ.data.settings)
    setPrefs(merged)
    setSaved(merged)
  }, [settingsQ.data])

  const set = <K extends keyof Prefs>(key: K, value: Prefs[K]) =>
    setPrefs((p) => ({ ...p, [key]: value }))

  function chooseMode(next: Mode) {
    setMode(next)
    localStorage.setItem('servd-theme-mode', next)
    setTheme(next === 'system' ? resolveSystem() : next)
  }

  function onSave() {
    // The backend reads the bare flat object; prefs IS that object (no index signature on the typed
    // interface, so cast for the Record<string, unknown> mutation input).
    saveSettings.mutate(prefs as unknown as Record<string, unknown>, {
      onSuccess: (view) => {
        const merged = mergePrefs(view.settings)
        setPrefs(merged)
        setSaved(merged)
        toast('Preferences saved', 'success')
      },
      onError: () => toast('Could not save preferences.', 'error'),
    })
  }

  if (settingsQ.isLoading) {
    return (
      <Box py={8}>
        <Spinner size="lg" />
      </Box>
    )
  }

  return (
    <Stack>
      <SettingsSection title="Appearance" description="Choose how the dashboard looks on this device.">
        <Box role="radiogroup" aria-label="Appearance" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {MODES.map((m) => {
            const active = mode === m.id
            const Icon = m.Icon
            return (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => chooseMode(m.id)}
                style={{
                  flex: 1,
                  minWidth: 150,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '14px 16px',
                  borderRadius: 10,
                  cursor: 'pointer',
                  textAlign: 'left',
                  background: 'var(--color-panel)',
                  border: active
                    ? '1.5px solid var(--color-brand)'
                    : '1px solid var(--color-border-subtle)',
                  color: 'var(--color-text)',
                }}
              >
                <Icon size={20} />
                <Text weight={active ? 'medium' : 'normal'}>{m.label}</Text>
              </button>
            )
          })}
        </Box>
      </SettingsSection>

      <SettingsSection title="Order alerts" description="How the dashboard and kitchen screen tell you about new orders.">
        <ToggleCard>
          <ToggleRow
            title="Play a sound for new orders"
            description="Plays on this device and the kitchen screen"
            checked={prefs.sound}
            onCheckedChange={(v) => set('sound', v)}
            extra={
              <Select
                aria-label="Alert sound"
                value={prefs.soundName}
                onChange={(e) => set('soundName', e.target.value)}
                disabled={!prefs.sound}
              >
                <option>Bell</option>
                <option>Chime</option>
                <option>Ding</option>
              </Select>
            }
          />
          <ToggleRow
            title="Repeat until someone accepts"
            description="Rings every 30 seconds while an order is waiting"
            checked={prefs.repeat}
            onCheckedChange={(v) => set('repeat', v)}
          />
          <ToggleRow
            title="Flag orders running late"
            description="Orders turn red on the kitchen screen"
            checked={prefs.flagLate}
            onCheckedChange={(v) => set('flagLate', v)}
            extra={
              <Select
                aria-label="Flag orders after"
                value={prefs.lateAfter}
                onChange={(e) => set('lateAfter', e.target.value)}
                disabled={!prefs.flagLate}
              >
                {['15', '20', '25', '30', '45'].map((m) => (
                  <option key={m} value={m}>
                    After {m} mins
                  </option>
                ))}
              </Select>
            }
          />
        </ToggleCard>
      </SettingsSection>

      <SettingsSection title="Kitchen" description="Control how orders reach the kitchen.">
        <ToggleCard>
          <ToggleRow
            title="Accept orders automatically"
            description="When off, staff tap Start preparing to accept each order"
            checked={prefs.autoAccept}
            onCheckedChange={(v) => set('autoAccept', v)}
          />
          <ToggleRow
            title="Print a ticket for every order"
            description="Uses the printer connected to the kitchen screen"
            checked={prefs.printTicket}
            onCheckedChange={(v) => set('printTicket', v)}
          />
        </ToggleCard>
        <FormField label="Target prep time" htmlFor="pref-prep" hint="Used for the Avg prep time card and late alerts">
          <Input id="pref-prep" value={prefs.prepTime} onChange={(e) => set('prepTime', e.target.value)} />
        </FormField>
      </SettingsSection>

      <SettingsSection title="Guest menu" description="What guests see after they scan a table QR code.">
        <ToggleCard>
          <ToggleRow
            title="Show prep times"
            description="Shown next to each dish"
            checked={prefs.showPrep}
            onCheckedChange={(v) => set('showPrep', v)}
          />
          <ToggleRow
            title="Let guests add a tip"
            description="Tips are paid out with your sales"
            checked={prefs.tips}
            onCheckedChange={(v) => set('tips', v)}
            extra={
              prefs.tips ? (
                <Box role="radiogroup" aria-label="Suggested tip" style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                  {TIPS.map((t) => {
                    const active = prefs.defaultTip === t
                    return (
                      <button
                        key={t}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => set('defaultTip', t)}
                        style={{
                          borderRadius: 6,
                          padding: '2px 7px',
                          fontSize: 13,
                          cursor: 'pointer',
                          background: active ? 'var(--color-badge-bg)' : 'var(--color-action-secondary-bg)',
                          color: active ? 'var(--color-brand)' : 'var(--color-text)',
                        }}
                      >
                        {t}%
                      </button>
                    )
                  })}
                </Box>
              ) : null
            }
          />
          <ToggleRow
            title="Show sold-out dishes"
            description="Sold-out dishes appear greyed out instead of hidden"
            checked={prefs.showSoldOut}
            onCheckedChange={(v) => set('showSoldOut', v)}
          />
        </ToggleCard>
      </SettingsSection>

      <SettingsSection title="Email notifications" description="Sent to your account's email address">
        <Stack gap={3}>
          {EMAILS.map((e) => {
            const checked = prefs.emails[e.key]
            return (
              <Checkbox
                key={e.key}
                checked={checked}
                onChange={() => set('emails', { ...prefs.emails, [e.key]: !checked })}
                label={
                  <Stack>
                    <Text size="sm">{e.title}</Text>
                    {e.description ? (
                      <Text size="sm" tone="text-muted">
                        {e.description}
                      </Text>
                    ) : null}
                  </Stack>
                }
              />
            )
          })}
        </Stack>
      </SettingsSection>

      <FormActions onCancel={() => setPrefs(saved)} onSave={onSave} busy={saveSettings.isPending} />
    </Stack>
  )
}
