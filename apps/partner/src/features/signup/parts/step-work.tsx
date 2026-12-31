import { useState } from 'react'
import { Box, Button, Input, Select, Stack, Text, useToast } from '@servd/ui'
import { Field } from './field'

interface StepWorkProps {
  firstName: string
  initialCompany: string
  loading: boolean
  onContinue: (data: { company: string; kind: string; howKnow: string }) => void
}

/** Step 3 — "Hi {name}, tell us about your work": company/own name, company-or-individual, how-you-know. */
export function StepWork({ firstName, initialCompany, loading, onContinue }: Readonly<StepWorkProps>) {
  const { toast } = useToast()
  const [company, setCompany] = useState(initialCompany)
  const [kind, setKind] = useState('company')
  const [howKnow, setHowKnow] = useState('advertise')

  function submit() {
    if (!company.trim()) {
      toast('Add a company or your own name.', 'error')
      return
    }
    onContinue({ company: company.trim(), kind, howKnow })
  }

  // Figma rhythm: pips→heading 28 (in WizardShell), heading→sub 10, sub→fields 32, fields gap 20,
  // fields→button 36.
  return (
    <div>
      <Text as="h1" size="title-lg" weight="medium">
        {firstName ? (
          <>
            Hi{' '}
            <Text as="span" size="title-lg" weight="medium" tone="text-link">
              {firstName}
            </Text>
            , tell us about your work
          </>
        ) : (
          'Tell us about your work'
        )}
      </Text>
      <Box style={{ height: 10 }} />
      <Text size="sm" tone="text-muted">
        We’ll use this to set up your referral link. You can change any of it later.
      </Text>
      <Box style={{ height: 32 }} />

      <Stack gap={5}>
        <Field label="Company name, or your own" htmlFor="w-company" help="Restaurants see this when they join with your link.">
          <Input id="w-company" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Hello Ibadan" autoFocus />
        </Field>
        <Field label="Are you a company or an individual?" htmlFor="w-kind">
          <Select id="w-kind" value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="company">Company</option>
            <option value="individual">Individual</option>
          </Select>
        </Field>
        <Field label="How do you know the restaurants?" htmlFor="w-how">
          <Select id="w-how" value={howKnow} onChange={(e) => setHowKnow(e.target.value)}>
            <option value="advertise">They advertise with us</option>
            <option value="customer">I’m a regular customer</option>
            <option value="network">They’re in my network</option>
            <option value="agency">I run a hospitality agency</option>
            <option value="other">Something else</option>
          </Select>
        </Field>
      </Stack>

      <Box style={{ height: 36 }} />
      <Button fullWidth onClick={submit} loading={loading}>
        Continue
      </Button>
    </div>
  )
}
