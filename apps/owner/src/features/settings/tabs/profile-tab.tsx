import { useEffect, useMemo, useState } from 'react'
import { Avatar, Box, Button, FormField, Input, Row, Select, Spinner, Stack, Text, Textarea, useToast } from '@servd/ui'
import { useBranches, useBusinessProfile, useSaveProfile } from '../api/use-business'
import type { ProfileInput } from '../types/settings'
import { FormActions, SettingsSection } from '../widgets/settings-chrome'

const RESTAURANT_TYPES = [
  'restaurant',
  'fast food',
  'cafe',
  'bar & lounge',
  'bakery',
  'food truck',
  'cloud kitchen',
]

const TIMEZONES = [
  { value: 'Africa/Lagos', label: 'West Africa Time · Lagos' },
  { value: 'Africa/Accra', label: 'Greenwich Mean Time · Accra' },
  { value: 'Europe/London', label: 'British Time · London' },
]

const CURRENCIES = [
  { value: 'NGN', label: 'Nigerian Naira (₦)' },
  { value: 'GHS', label: 'Ghanaian Cedi (₵)' },
  { value: 'KES', label: 'Kenyan Shilling (KSh)' },
]

// Figma shows these business-profile fields, but the backend profile has only name/type/currency
// (+ branch address). They're kept as local-only inputs to match Figma and do NOT persist — flagged
// in apps/owner/FIGMA-PASS-2.md.
interface ProfileExtras {
  legalName: string
  email: string
  phone: string
  cac: string
  taxId: string
  currency: string
}

export function ProfileTab() {
  const { toast } = useToast()
  const profileQ = useBusinessProfile()
  const branchesQ = useBranches()
  const save = useSaveProfile()

  const [form, setForm] = useState<ProfileInput>({ name: '', type: null, timezone: 'Africa/Lagos' })
  const [saved, setSaved] = useState<ProfileInput>(form)
  // Local-only Figma fields (not persisted — see ProfileExtras note). Seeded with sample content.
  const [extras, setExtras] = useState<ProfileExtras>({
    legalName: '',
    email: '',
    phone: '',
    cac: '',
    taxId: '',
    currency: 'NGN',
  })
  const setExtra = (key: keyof ProfileExtras) => (value: string) =>
    setExtras((e) => ({ ...e, [key]: value }))

  const business = profileQ.data
  useEffect(() => {
    if (!business) return
    const next = { name: business.name, type: business.type, timezone: business.timezone }
    setForm(next)
    setSaved(next)
    setExtras((e) => ({
      ...e,
      legalName: e.legalName || `${business.name} Hospitality Ltd`,
      email: e.email || 'hello@peppersoupvilla.ng',
      phone: e.phone || '+234 803 412 7781',
      cac: e.cac || 'RC 1847221',
      taxId: e.taxId || '23847116-0001',
      currency: business.currency || e.currency,
    }))
  }, [business])

  const branch = useMemo(
    () => branchesQ.data?.find((b) => b.isDefault) ?? branchesQ.data?.[0] ?? null,
    [branchesQ.data],
  )

  const initial = form.name.trim().replace(/^the\s+/i, '').charAt(0).toUpperCase() || 'R'
  const set = (key: keyof ProfileInput) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }))

  function onSave() {
    save.mutate(form, {
      onSuccess: (b) => {
        setSaved({ name: b.name, type: b.type, timezone: b.timezone })
        toast('Profile saved', 'success')
      },
      onError: () => toast('Could not save the profile.', 'error'),
    })
  }

  if (profileQ.isLoading || !business) {
    return (
      <Box py={8}>
        <Spinner size="lg" />
      </Box>
    )
  }

  return (
    <Stack>
      <SettingsSection
        title="Restaurant logo"
        description="Shown on your guest menu, receipts and QR codes. Square PNG or JPG, at least 400 px."
      >
        <Row gap={3} align="center">
          <Box
            radius="card"
            style={{
              width: 64,
              height: 64,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--color-brand)',
            }}
          >
            <Text size="2xl" weight="medium" tone="text-on-dark">
              {initial}
            </Text>
          </Box>
          {/* Upload/Remove are visual — logo upload isn't on the backend yet (flagged). */}
          <Button variant="secondary" onClick={() => toast('Logo upload isn’t available yet.', 'info')}>
            Upload new
          </Button>
          <Button variant="ghost" onClick={() => toast('Logo upload isn’t available yet.', 'info')}>
            Remove
          </Button>
        </Row>
      </SettingsSection>

      <SettingsSection
        title="Business details"
        description="This is how your restaurant appears to guests and on receipts."
      >
        <FormField label="Restaurant name" htmlFor="p-name">
          <Input id="p-name" value={form.name} onChange={(e) => set('name')(e.target.value)} />
        </FormField>
        <FormField label="Legal business name" hint="Optional" htmlFor="p-legal">
          <Input id="p-legal" value={extras.legalName} onChange={(e) => setExtra('legalName')(e.target.value)} />
        </FormField>
        <Row gap={3} style={{ flexWrap: 'wrap' }}>
          <FormField label="Business email" htmlFor="p-email">
            <Input id="p-email" type="email" value={extras.email} onChange={(e) => setExtra('email')(e.target.value)} />
          </FormField>
          <FormField label="Phone number" htmlFor="p-phone">
            <Input id="p-phone" value={extras.phone} onChange={(e) => setExtra('phone')(e.target.value)} />
          </FormField>
        </Row>
        <FormField label="Restaurant type" htmlFor="p-type">
          <Select id="p-type" value={form.type ?? ''} onChange={(e) => set('type')(e.target.value)}>
            <option value="">Not set</option>
            {RESTAURANT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField label="Main address" hint="Read-only here — edit it from Tables & QR's branch settings." htmlFor="p-address">
          <Textarea id="p-address" value={branch?.address ?? 'Not set'} rows={2} disabled />
        </FormField>
      </SettingsSection>

      <SettingsSection
        title="Registration and tax"
        description="Printed on receipts and tax reports."
      >
        <Row gap={3} style={{ flexWrap: 'wrap' }}>
          <FormField label="CAC number" htmlFor="p-cac">
            <Input id="p-cac" value={extras.cac} onChange={(e) => setExtra('cac')(e.target.value)} />
          </FormField>
          <FormField label="Tax ID (TIN)" htmlFor="p-tin">
            <Input id="p-tin" value={extras.taxId} onChange={(e) => setExtra('taxId')(e.target.value)} />
          </FormField>
        </Row>
      </SettingsSection>

      <SettingsSection title="Region" description="Used for prices, reports and order times.">
        <Row gap={3} style={{ flexWrap: 'wrap' }}>
          <FormField label="Currency" htmlFor="p-currency">
            <Select id="p-currency" value={extras.currency} onChange={(e) => setExtra('currency')(e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label="Time zone" htmlFor="p-tz">
            <Select id="p-tz" value={form.timezone} onChange={(e) => set('timezone')(e.target.value)}>
              {TIMEZONES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </Select>
          </FormField>
        </Row>
      </SettingsSection>

      <SettingsSection title="Your account" description="The owner account can manage billing and staff.">
        <Box border="border" radius="card" bg="panel" p={4}>
          <Row gap={3} align="center">
            <Avatar name={business.name} tone="brand" size="md" />
            <Stack style={{ minWidth: 0, flex: 1 }}>
              <Text weight="medium">{business.name}</Text>
              <Text size="sm" tone="text-muted">
                Owner · {extras.email}
              </Text>
            </Stack>
            <Button variant="secondary" onClick={() => toast('Account details open from your profile menu.', 'info')}>
              Edit details
            </Button>
          </Row>
        </Box>
      </SettingsSection>

      <FormActions
        onCancel={() => setForm(saved)}
        onSave={onSave}
        busy={save.isPending}
      />
    </Stack>
  )
}
