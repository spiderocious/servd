import { useEffect, useMemo, useState } from 'react'
import { presignAndUpload } from '@servd/api'
import { Avatar, Box, Button, FormField, ImageCropper, Input, Row, Select, Spinner, Stack, Text, Textarea, useToast } from '@servd/ui'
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

  const [form, setForm] = useState<ProfileInput>({
    name: '',
    type: null,
    timezone: 'Africa/Lagos',
    logoUrl: null,
  })
  const [saved, setSaved] = useState<ProfileInput>(form)
  // The logo upload runs on its own (crop → presign → PUT → PATCH profile), separate from the form's Save.
  const [logoBusy, setLogoBusy] = useState(false)
  const [cropOpen, setCropOpen] = useState(false)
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
    const next: ProfileInput = {
      name: business.name,
      type: business.type,
      timezone: business.timezone,
      logoUrl: business.logoUrl,
    }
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
        setSaved({ name: b.name, type: b.type, timezone: b.timezone, logoUrl: b.logoUrl })
        toast('Profile saved', 'success')
      },
      onError: () => toast('Could not save the profile.', 'error'),
    })
  }

  // Persist a logo change: PATCH the WHOLE current form with the new logoUrl (absent = clear on the
  // backend, so we always send every field), then sync local state so the preview + Save baseline
  // reflect it. useSaveProfile writes the fresh business into the shared ['owner','business','profile']
  // cache, so the sidebar/mobile brand mark (restaurant-switcher reads the same key) and the dashboard
  // setup checklist both update immediately — no refresh. Used by both upload and remove.
  async function persistLogo(logoUrl: string | null) {
    const next: ProfileInput = { ...form, logoUrl }
    const updated = await save.mutateAsync(next)
    const synced: ProfileInput = {
      name: updated.name,
      type: updated.type,
      timezone: updated.timezone,
      logoUrl: updated.logoUrl,
    }
    setForm(synced)
    setSaved(synced)
  }

  // The ImageCropper hands back an already-cropped square PNG File; presign + upload it, then persist.
  async function onCroppedLogo(file: File) {
    setLogoBusy(true)
    try {
      const publicUrl = await presignAndUpload(file, 'logo')
      await persistLogo(publicUrl)
      setCropOpen(false)
      toast('Logo saved successfully', 'success')
    } catch {
      toast('Could not upload that logo. Please try again.', 'error')
    } finally {
      setLogoBusy(false)
    }
  }

  async function onRemoveLogo() {
    setLogoBusy(true)
    try {
      await persistLogo(null)
      toast('Logo removed', 'success')
    } catch {
      toast('Could not remove the logo. Please try again.', 'error')
    } finally {
      setLogoBusy(false)
    }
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
      <SettingsSection divider={false}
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
              overflow: 'hidden',
              background: 'var(--color-brand)',
            }}
          >
            {form.logoUrl ? (
              <img
                src={form.logoUrl}
                alt="Restaurant logo"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <Text size="2xl" weight="medium" tone="text-on-dark">
                {initial}
              </Text>
            )}
          </Box>
          {/* Opens the cropper modal: pick → zoom/pan → square crop. On save the cropper hands back a
              square PNG File which we presign (POST /owner/uploads kind "logo"), PUT, and store as the
              business logoUrl. */}
          <Button
            variant="secondary"
            loading={logoBusy}
            onClick={() => setCropOpen(true)}
          >
            {form.logoUrl ? 'Replace' : 'Upload new'}
          </Button>
          {form.logoUrl ? (
            <Button variant="ghost" disabled={logoBusy} onClick={onRemoveLogo}>
              Remove
            </Button>
          ) : null}
        </Row>

        <ImageCropper
          open={cropOpen}
          onClose={() => setCropOpen(false)}
          onCropped={onCroppedLogo}
          busy={logoBusy}
          title="Update your logo"
        />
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
