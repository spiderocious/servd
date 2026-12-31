import { useState } from 'react'
import { Box, Button, Checkbox, Input, Stack, Text, useToast } from '@servd/ui'
import { Field } from './field'

interface StepAccountProps {
  initial: { email: string; name: string; phone: string }
  loading: boolean
  onSubmit: (data: { email: string; name: string; phone: string }) => void
  onLogin: () => void
}

/** The muted "+234" prefix shown inside the phone input, with a hairline divider. */
function PhonePrefix() {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, paddingLeft: 2 }}>
      <Text as="span" size="sm" tone="text-muted">
        +234
      </Text>
      <span style={{ width: 1, height: 18, background: 'var(--color-border)' }} />
    </span>
  )
}

/** Step 1 — Become a Servd partner: full name, email, phone (+234), consent → Create account. */
export function StepAccount({ initial, loading, onSubmit, onLogin }: Readonly<StepAccountProps>) {
  const { toast } = useToast()
  const [name, setName] = useState(initial.name)
  const [email, setEmail] = useState(initial.email)
  const [phone, setPhone] = useState(initial.phone)
  const [agreed, setAgreed] = useState(false)

  function submit() {
    if (!name.trim()) {
      toast('Tell us your name.', 'error')
      return
    }
    if (!email.includes('@')) {
      toast('Enter a valid email.', 'error')
      return
    }
    if (!agreed) {
      toast('Please accept the partner terms to continue.', 'error')
      return
    }
    onSubmit({ email: email.trim(), name: name.trim(), phone: phone.trim() })
  }

  // Figma rhythm: heading→sub 8, sub→fields 24, fields gap 16, fields→consent 16, consent→button 24,
  // button→login 16. Built with explicit spacers rather than a single uniform Stack gap.
  return (
    <div>
      <Text as="h1" size="promo" weight="semibold">
        Become a Servd partner
      </Text>
      <Box style={{ height: 8 }} />
      <Text size="body-lg" tone="text-muted">
        Bring restaurants to Servd and earn 20% of our service fee from each one for a year.
      </Text>
      <Box style={{ height: 24 }} />

      <Stack gap={4}>
        <Field label="Full name" htmlFor="s-name">
          <Input id="s-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ayo Adeleke" autoFocus />
        </Field>
        <Field label="Email address" htmlFor="s-email">
          <Input id="s-email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="partner@example.com" inputMode="email" />
        </Field>
        <Field label="Phone number" htmlFor="s-phone" help="We’ll only call if there’s a problem with a payout.">
          <Input
            id="s-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="800 000 0000"
            inputMode="tel"
            leftElement={<PhonePrefix />}
          />
        </Field>
      </Stack>

      <Box style={{ height: 16 }} />
      <Checkbox
        checked={agreed}
        onChange={(e) => setAgreed(e.target.checked)}
        label={
          <Text size="body-sm" tone="text-muted">
            I agree to Servd’s Partner terms and Privacy policy
          </Text>
        }
      />

      <Box style={{ height: 24 }} />
      <Button fullWidth onClick={submit} loading={loading}>
        Create account
      </Button>

      <Box style={{ height: 16 }} />
      <Box style={{ textAlign: 'center' }}>
        <Text size="body-sm" tone="text-muted">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onLogin}
            style={{ border: 0, background: 'none', color: 'var(--color-brand)', fontWeight: 600, font: 'inherit', cursor: 'pointer' }}
          >
            Log in
          </button>
        </Text>
      </Box>
    </div>
  )
}
