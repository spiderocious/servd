import { useEffect, useRef, useState } from 'react'
import { Box, Button, Input, Row, Select, Stack, Text, useToast } from '@servd/ui'
import { ArrowLeft, Check, Shield } from '@icons'
import { useResolveSignupAccount, useAddSignupAccount } from '../api/use-signup'
import { Field } from './field'
import { BANK_OPTIONS } from './bank-options'

interface StepBankProps {
  partnerName: string
  onBack: () => void
  onDone: (bankLabel: string, referralLink: string) => void
  onSkip: () => void
}

/** Step 4 — where should we send your money: bank + account number → confirm name → Finish setup. */
export function StepBank({ partnerName, onBack, onDone, onSkip }: Readonly<StepBankProps>) {
  const { toast } = useToast()
  const resolve = useResolveSignupAccount()
  const add = useAddSignupAccount()

  const [bankCode, setBankCode] = useState('058')
  const [accountNumber, setAccountNumber] = useState('')
  // The resolved name is the mutation's own data for the CURRENT (bank, number) pair — not copied into
  // local state (which a StrictMode double-run of the effect would clobber). `reset()` clears it when
  // the inputs change so a stale name never shows.
  const resolveRef = useRef(resolve)
  resolveRef.current = resolve
  const resolvedName = resolve.data?.accountName ?? ''

  // Resolve the account name once the number is 10 digits and a bank is chosen. Debounced via the
  // 10-digit gate; the mutation holds the result, so no local mirror.
  useEffect(() => {
    resolveRef.current.reset()
    if (accountNumber.length !== 10) return
    const r = resolveRef.current
    r.mutate({ bankCode, accountNumber })
  }, [accountNumber, bankCode])

  const bankName = BANK_OPTIONS.find((b) => b.code === bankCode)?.name ?? bankCode

  function finish() {
    if (accountNumber.length !== 10 || !resolvedName) {
      toast('Enter an account number we can confirm, or skip for now.', 'error')
      return
    }
    add.mutate(
      { bankCode, accountNumber, accountName: resolvedName },
      {
        onSuccess: () => onDone(`${bankName.split(' ')[0]} ••••${accountNumber.slice(-4)}`, referralLinkOf(partnerName)),
        onError: () => toast('Could not save your bank account.', 'error'),
      },
    )
  }

  return (
    <div>
      <Text as="h1" size="title-lg" weight="medium">
        Where should we send your money?
      </Text>
      <Box style={{ height: 10 }} />
      <Text tone="text-muted" size="sm">
        Each month’s earnings are ready on the 1st of the next month. You choose when to withdraw them.
      </Text>
      <Box style={{ height: 32 }} />

      <Stack gap={5}>
        <Field label="Bank" htmlFor="b-bank">
          <Select id="b-bank" value={bankCode} onChange={(e) => setBankCode(e.target.value)}>
            {BANK_OPTIONS.map((b) => (
              <option key={b.code} value={b.code}>
                {b.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Account number" htmlFor="b-acct">
          <Input
            id="b-acct"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
            placeholder="0000000000"
            inputMode="numeric"
          />
          {resolve.isPending ? (
            <>
              <Box style={{ height: 8 }} />
              <Text size="sm" tone="text-muted">
                Checking…
              </Text>
            </>
          ) : resolvedName ? (
            <>
              <Box style={{ height: 8 }} />
              {/* Green "account name confirmed" chip (positive-bg). */}
              <Box style={{ padding: '9px 12px' }} radius="card" bg="positive-bg">
                <Row gap={2} align="center">
                  <span style={{ color: 'var(--color-positive-fg)', display: 'inline-flex' }}>
                    <Check size={16} />
                  </span>
                  <Text size="body-lg" style={{ color: 'var(--color-positive-fg)' }}>
                    {resolvedName}
                  </Text>
                  <Text size="body-sm" style={{ color: 'var(--color-positive-fg)' }}>
                    Account name confirmed
                  </Text>
                </Row>
              </Box>
            </>
          ) : null}
        </Field>
        <Row gap={2} align="center">
          <span style={{ color: 'var(--color-text-muted)', display: 'inline-flex' }}>
            <Shield size={16} />
          </span>
          <Text size="body-sm" tone="text-muted">
            We only use this to pay you. Your details are encrypted.
          </Text>
        </Row>
      </Stack>

      <Box style={{ height: 36 }} />
      <Row gap={2} align="center">
        <button
          type="button"
          aria-label="Back"
          onClick={onBack}
          style={{
            width: 44,
            height: 44,
            borderRadius: 999,
            border: 0,
            background: 'var(--color-kbd-bg, #efefed)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <ArrowLeft size={18} />
        </button>
        <div style={{ flex: 1 }}>
          <Button fullWidth onClick={finish} loading={add.isPending} disabled={!resolvedName}>
            Finish
          </Button>
        </div>
      </Row>
      <Box style={{ height: 16 }} />
      <Row justify="center">
        <button
          type="button"
          onClick={onSkip}
          style={{ border: 0, background: 'none', color: 'var(--color-text-muted)', font: 'inherit', textDecoration: 'underline', cursor: 'pointer' }}
        >
          Skip for now
        </button>
      </Row>
    </div>
  )
}

function referralLinkOf(name: string | undefined): string {
  if (!name) return ''
  return `getservd.io/r/${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
}
