import { useState } from 'react'
import { Box, Button, Drawer, FormField, Input, Row, Select, Spacer, Stack, Switch, Text } from '@servd/ui'
import type { BranchView, TaxAppliesTo, TaxCalc, TaxChargeType, TaxRuleInput, TaxRuleView } from '../types/settings'

const APPLIES_TO: { value: TaxAppliesTo; label: string }[] = [
  { value: 'all', label: 'All items' },
  { value: 'dine_in', label: 'Dine-in orders' },
  { value: 'counter', label: 'Counter orders' },
  { value: 'drinks', label: 'Drinks only' },
]

const naira = (n: number) =>
  `₦${n.toLocaleString('en-NG', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`

/** New / edit tax drawer. Shows a live example (over a ₦5,000 dish) as the owner types. */
export function TaxDrawer({
  tax,
  branches,
  busy,
  onClose,
  onSave,
}: {
  tax: TaxRuleView | null
  branches: BranchView[]
  busy?: boolean
  onClose: () => void
  onSave: (input: TaxRuleInput) => void
}) {
  const [name, setName] = useState(tax?.name ?? '')
  const [rate, setRate] = useState(
    tax ? (tax.calc === 'percent' ? String(tax.rateBps / 100) : String(tax.fixedMinor / 100)) : '',
  )
  const [calc, setCalc] = useState<TaxCalc>(tax?.calc ?? 'percent')
  const [type, setType] = useState<TaxChargeType>(tax?.type ?? 'on_top')
  const [appliesTo, setAppliesTo] = useState<TaxAppliesTo>(tax?.appliesTo ?? 'all')
  const [branchId, setBranchId] = useState<string>(tax?.branchId ?? '')
  const [regNumber, setRegNumber] = useState(tax?.regNumber ?? '')
  const [showOnReceipt, setShowOnReceipt] = useState(tax?.showOnReceipt ?? true)

  const r = Number.parseFloat(rate) || 0
  const onTopTotal = calc === 'percent' ? 5000 * (1 + r / 100) : 5000 + r
  const includedTax = calc === 'percent' ? 5000 - 5000 / (1 + r / 100) : Math.min(r, 5000)
  const valid = name.trim().length > 0 && r > 0

  function submit() {
    onSave({
      branchId: branchId || undefined,
      name: name.trim(),
      rateBps: calc === 'percent' ? Math.round(r * 100) : 0,
      fixedMinor: calc === 'fixed' ? Math.round(r * 100) : 0,
      calc,
      type,
      appliesTo,
      active: tax?.active ?? true,
      regNumber: regNumber.trim() || undefined,
      showOnReceipt,
    })
  }

  const chargeOptions = [
    {
      id: 'on_top' as const,
      title: 'Added on top of the price',
      hint: `A ₦5,000 dish costs the guest ${naira(Math.round(onTopTotal * 100) / 100)}`,
    },
    {
      id: 'included' as const,
      title: 'Included in the price',
      hint: `A ₦5,000 dish stays ₦5,000, of which ${naira(Math.round(includedTax * 100) / 100)} is tax`,
    },
  ]

  return (
    <Drawer open size="md" onClose={onClose} title={tax ? 'Edit tax' : 'New tax'}>
      <Stack gap={5}>
        <FormField label="Tax name" htmlFor="tax-name" hint="Shown on guest bills and receipts">
          <Input
            id="tax-name"
            autoFocus
            placeholder="e.g. Lagos consumption tax"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </FormField>

        <Row gap={3} align="start" style={{ flexWrap: 'wrap' }}>
          <FormField label="Rate" htmlFor="tax-rate">
            <Input
              id="tax-rate"
              inputMode="decimal"
              placeholder="0"
              value={rate}
              onChange={(e) => setRate(e.target.value.replace(/[^\d.]/g, ''))}
            />
          </FormField>
          <FormField label="Calculated as" htmlFor="tax-calc">
            <Select id="tax-calc" value={calc} onChange={(e) => setCalc(e.target.value as TaxCalc)}>
              <option value="percent">Percentage of price</option>
              <option value="fixed">Fixed amount per order</option>
            </Select>
          </FormField>
        </Row>

        <Stack gap={2} role="radiogroup" aria-label="How it is charged">
          <Text size="sm" weight="medium">
            How it is charged
          </Text>
          {chargeOptions.map((o) => {
            const active = type === o.id
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setType(o.id)}
                style={{
                  display: 'flex',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 10,
                  cursor: 'pointer',
                  textAlign: 'left',
                  background: active ? 'var(--color-badge-bg)' : 'var(--color-panel)',
                  border: active
                    ? '1.5px solid var(--color-brand)'
                    : '1px solid var(--color-border-subtle)',
                  color: 'var(--color-text)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flexShrink: 0,
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    marginTop: 2,
                    background: 'var(--color-panel)',
                    border: active ? '5px solid var(--color-brand)' : '1.5px solid var(--color-border-subtle)',
                  }}
                />
                <Stack>
                  <Text weight="medium">{o.title}</Text>
                  <Text size="sm" tone="text-muted">
                    {o.hint}
                  </Text>
                </Stack>
              </button>
            )
          })}
        </Stack>

        <FormField label="Applies to" htmlFor="tax-applies">
          <Select id="tax-applies" value={appliesTo} onChange={(e) => setAppliesTo(e.target.value as TaxAppliesTo)}>
            {APPLIES_TO.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          label="Branch"
          htmlFor="tax-branch"
          hint="Leave as All branches unless this tax is local to one branch"
        >
          <Select id="tax-branch" value={branchId} onChange={(e) => setBranchId(e.target.value)}>
            <option value="">All branches</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="Registration number" htmlFor="tax-reg">
          <Input id="tax-reg" value={regNumber} onChange={(e) => setRegNumber(e.target.value)} />
        </FormField>

        <Box border="border" radius="card" bg="panel" px={4} py={3}>
          <Row gap={4} align="center">
            <Text style={{ flex: 1 }}>Show on receipts</Text>
            <Switch checked={showOnReceipt} onCheckedChange={setShowOnReceipt} aria-label="Show on receipts" />
          </Row>
        </Box>

        <Row gap={2} align="center">
          <Spacer grow />
          <Button variant="secondary" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button variant="primary" onClick={submit} disabled={!valid} loading={busy}>
            {tax ? 'Save changes' : 'Create tax'}
          </Button>
        </Row>
      </Stack>
    </Drawer>
  )
}
