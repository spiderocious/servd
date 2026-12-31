import { useState } from 'react'
import {
  Avatar,
  Box,
  Button,
  Divider,
  FieldLabel,
  Grid,
  Input,
  Row,
  Spacer,
  Stack,
  Text,
  useToast,
} from '@servd/ui'
import { usePartnerAuth } from '../../../app/partner-auth'
import { useUpdateProfile } from '../api/use-settings'
import { SettingsRow } from './settings-row'

/** Settings → Profile: logo, partner details (name/legal/email/phone/address), the account, Save. */
export function ProfileTab() {
  const { partner } = usePartnerAuth()
  const { toast } = useToast()
  const save = useUpdateProfile()

  const [name, setName] = useState(partner?.name ?? '')
  const [legalName, setLegalName] = useState(partner?.legalName ?? '')
  const [phone, setPhone] = useState(partner?.phone ?? '')
  const [address, setAddress] = useState(partner?.address ?? '')

  function reset() {
    setName(partner?.name ?? '')
    setLegalName(partner?.legalName ?? '')
    setPhone(partner?.phone ?? '')
    setAddress(partner?.address ?? '')
  }

  function onSave() {
    if (!name.trim()) {
      toast('Add your partner name.', 'error')
      return
    }
    save.mutate(
      { name: name.trim(), workDescription: partner?.workDescription ?? '', legalName: legalName.trim(), phone: phone.trim(), address: address.trim() },
      {
        onSuccess: () => toast('Profile saved', 'success'),
        onError: () => toast('Could not save your profile.', 'error'),
      },
    )
  }

  return (
    <Stack gap={5}>
      <SettingsRow title="Logo or photo" description="Shown on your invite page. Square PNG or JPG, at least 400 px.">
        <Row gap={3} align="center">
          <Avatar name={partner?.name ?? 'Partner'} size="lg" tone="brand" src={partner?.logoUrl || undefined} />
          <Button variant="secondary" disabled>
            Upload new
          </Button>
          <Button variant="ghost" disabled>
            Remove
          </Button>
        </Row>
      </SettingsRow>

      <Divider />

      <SettingsRow title="Partner details" description="Your name or your company’s. Restaurants see it when they join with your link.">
        <Stack gap={4}>
          <Stack gap={1}>
            <FieldLabel htmlFor="p-name">Partner name</FieldLabel>
            <Input id="p-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Hello Ibadan" />
          </Stack>
          <Stack gap={1}>
            <FieldLabel htmlFor="p-legal" hint="optional">
              Legal business name
            </FieldLabel>
            <Input id="p-legal" value={legalName} onChange={(e) => setLegalName(e.target.value)} placeholder="Hello Ibadan Ltd" />
          </Stack>
          <Grid cols={2} gap={4}>
            <Stack gap={1}>
              <FieldLabel htmlFor="p-email">Email</FieldLabel>
              <Input id="p-email" value={partner?.email ?? ''} disabled />
            </Stack>
            <Stack gap={1}>
              <FieldLabel htmlFor="p-phone">Phone number</FieldLabel>
              <Input id="p-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+234 800 000 0000" inputMode="tel" />
            </Stack>
          </Grid>
          <Stack gap={1}>
            <FieldLabel htmlFor="p-address">Address</FieldLabel>
            <Input id="p-address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Bodija, Ibadan, Oyo State" />
          </Stack>
        </Stack>
      </SettingsRow>

      <Divider />

      <SettingsRow title="Your account" description="The person who logs in and requests payouts.">
        <Box style={{ padding: 16 }} radius="card" border="border">
          <Row gap={3} align="center">
            <Avatar name={partner?.name ?? 'Partner'} size="md" tone="pink" />
            <Stack gap={1}>
              <Text weight="medium">{partner?.name ?? '—'}</Text>
              <Text size="sm" tone="text-muted">
                Partner · {partner?.email ?? ''}
              </Text>
            </Stack>
          </Row>
        </Box>
      </SettingsRow>

      <Divider />

      <Row gap={2}>
        <Spacer grow />
        <Button variant="secondary" onClick={reset}>
          Cancel
        </Button>
        <Button onClick={onSave} loading={save.isPending}>
          Save changes
        </Button>
      </Row>
    </Stack>
  )
}
