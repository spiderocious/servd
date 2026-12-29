import { useState } from 'react'
import { formatMoney } from '@servd/core'
import {
  Badge,
  Box,
  Button,
  type DataTableColumn,
  DataTable,
  Divider,
  EmptyState,
  type MenuItem,
  Row,
  Spinner,
  Stack,
  Switch,
  Text,
  useToast,
} from '@servd/ui'
import { Plus, Receipt } from '@icons'
import { useDeleteTax, useSaveTax, useTaxPreview, useTaxes } from '../api/use-taxes'
import { useBranches, usePreferences } from '../api/use-business'
import type { TaxRuleView } from '../types/settings'
import { SettingsHeader, SettingsSection } from '../widgets/settings-chrome'
import { TaxDrawer } from '../widgets/tax-drawer'

const APPLIES_TO_LABEL: Record<string, string> = {
  all: 'All items',
  dine_in: 'Dine-in orders',
  counter: 'Counter orders',
  drinks: 'Drinks only',
}

const naira = (minor: number) =>
  `₦${(minor / 100).toLocaleString('en-NG', { minimumFractionDigits: minor % 100 ? 2 : 0, maximumFractionDigits: 2 })}`

const rateLabel = (t: TaxRuleView) =>
  t.calc === 'percent'
    ? `${(t.rateBps / 100).toFixed(2).replace(/\.?0+$/, '')}%`
    : `${naira(t.fixedMinor)} per order`

export function TaxesTab() {
  const { toast } = useToast()
  const taxesQ = useTaxes()
  const branchesQ = useBranches()
  const previewQ = useTaxPreview(500000, 'dine_in')
  const saveTax = useSaveTax()
  const deleteTax = useDeleteTax()

  const [editing, setEditing] = useState<TaxRuleView | 'new' | null>(null)
  // Figma "Tax settings" toggles — business-wide prefs on /owner/business/settings (#30/#29). Each
  // flips immediately and PUTs the whole flat prefs object (merge-then-save keeps other tabs' keys).
  const prefsCtl = usePreferences()
  const { prefs } = prefsCtl
  function saveTaxPref(patch: Partial<typeof prefs>, label: string) {
    prefsCtl.savePatch(patch, {
      onSuccess: () => toast(`${label} saved`, 'success'),
      onError: () => toast(`Could not save ${label.toLowerCase()}`, 'error'),
    })
  }

  const taxes = taxesQ.data ?? []
  const branches = branchesQ.data ?? []
  const example = previewQ.data

  const branchLabel = (branchId: string | null) =>
    branchId == null ? 'All branches' : (branches.find((b) => b.id === branchId)?.name ?? 'Unknown branch')

  function toggleActive(t: TaxRuleView) {
    saveTax.mutate(
      {
        id: t.id,
        input: {
          branchId: t.branchId ?? undefined,
          name: t.name,
          rateBps: t.rateBps,
          fixedMinor: t.fixedMinor,
          calc: t.calc,
          type: t.type,
          appliesTo: t.appliesTo,
          active: !t.active,
          regNumber: t.regNumber ?? undefined,
          showOnReceipt: t.showOnReceipt,
        },
      },
      {
        onSuccess: () => toast(`${t.name} ${t.active ? 'paused' : 'resumed'}`, 'info'),
        onError: () => toast('Could not update this tax.', 'error'),
      },
    )
  }

  function removeTax(t: TaxRuleView) {
    deleteTax.mutate(t.id, {
      onSuccess: () => toast(`${t.name} deactivated`, 'info'),
      onError: () => toast('Could not remove this tax.', 'error'),
    })
  }

  const columns: DataTableColumn<TaxRuleView>[] = [
    {
      key: 'name',
      header: 'Name',
      cardTitle: true,
      cell: (t) => (
        <button
          type="button"
          onClick={() => setEditing(t)}
          style={{ font: 'inherit', color: 'var(--color-text-link)', cursor: 'pointer', textAlign: 'left' }}
        >
          {t.name}
        </button>
      ),
    },
    { key: 'rate', header: 'Rate', cell: (t) => <Text>{rateLabel(t)}</Text> },
    { key: 'type', header: 'Type', cell: (t) => <Text>{t.type === 'on_top' ? 'Added on top' : 'Included in price'}</Text> },
    { key: 'applies', header: 'Applies to', cell: (t) => <Text>{APPLIES_TO_LABEL[t.appliesTo] ?? t.appliesTo}</Text> },
    { key: 'branches', header: 'Branches', cell: (t) => <Text>{branchLabel(t.branchId)}</Text> },
    {
      key: 'status',
      header: 'Status',
      cell: (t) => <Badge variant={t.active ? 'positive' : 'default'}>{t.active ? 'Active' : 'Paused'}</Badge>,
    },
  ]

  const rowActions = (t: TaxRuleView): MenuItem[] => [
    { label: 'Edit', onSelect: () => setEditing(t) },
    { label: t.active ? 'Pause' : 'Resume', onSelect: () => toggleActive(t) },
    { label: 'Delete', destructive: true, onSelect: () => removeTax(t) },
  ]

  return (
    <Stack gap={5}>
      <SettingsSection divider={false} title="Tax settings" description="Applies to every tax above.">
        <Box border="border" radius="card" bg="panel">
          <TaxPrefRow
            title="Show menu prices with tax included"
            hint="Guests see the final price on each dish"
            checked={prefs.showPricesWithTaxIncluded}
            onChange={(v) => saveTaxPref({ showPricesWithTaxIncluded: v }, 'Tax-inclusive pricing')}
            disabled={prefsCtl.isLoading || prefsCtl.isSaving}
            divider={false}
          />
          <TaxPrefRow
            title="Round tax to the nearest naira"
            hint="Avoids kobo on receipts"
            checked={prefs.roundTaxToNearestNaira}
            onChange={(v) => saveTaxPref({ roundTaxToNearestNaira: v }, 'Tax rounding')}
            disabled={prefsCtl.isLoading || prefsCtl.isSaving}
          />
          <TaxPrefRow
            title="Print tax numbers on receipts"
            hint="Shows your TIN and any tax registration numbers"
            checked={prefs.printTaxNumbersOnReceipts}
            onChange={(v) => saveTaxPref({ printTaxNumbersOnReceipts: v }, 'Receipt tax numbers')}
            disabled={prefsCtl.isLoading || prefsCtl.isSaving}
          />
        </Box>
      </SettingsSection>

      <SettingsHeader
        title="Taxes and charges"
        description="Added to guest bills and shown on receipts. Changes apply to new orders only."
        actions={
          <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setEditing('new')}>
            New tax
          </Button>
        }
      />

      {taxesQ.isLoading ? (
        <Box py={8}>
          <Spinner size="lg" />
        </Box>
      ) : taxes.length === 0 ? (
        // note-2 #32: no taxes/charges yet → the full elevated empty state (icon + CTA), same pattern
        // as Orders/Tables/Staff, instead of a bare grey line inside the table chrome.
        <EmptyState
          icon={<Receipt size={24} />}
          title="No taxes or charges yet"
          message="Add a tax or service charge — like VAT or a service fee — to apply it on new orders and show it on receipts."
          action={
            <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setEditing('new')}>
              New tax
            </Button>
          }
          minHeight={320}
        />
      ) : (
        <DataTable
          label="Taxes and charges"
          columns={columns}
          rows={taxes}
          rowKey={(t) => t.id}
          rowActions={rowActions}
        />
      )}

      <Box bg="page" radius="card" p={4}>
        <Text size="sm" tone="text-muted">
          {example && example.lines.length
            ? `Example: a ₦5,000 dish at a table comes to ${formatMoney(example.total)} (${example.lines
                .map((l) => `${formatMoney(l.amount)} ${l.name}`)
                .join(' + ')}).`
            : 'Example: a ₦5,000 dish at a table stays ₦5,000 — no taxes are added on top.'}
        </Text>
      </Box>

      {/* TaxPrefRow defined below */}
      {editing ? (
        <TaxDrawer
          key={editing === 'new' ? 'new' : editing.id}
          tax={editing === 'new' ? null : editing}
          branches={branches}
          busy={saveTax.isPending}
          onClose={() => setEditing(null)}
          onSave={(input) =>
            saveTax.mutate(
              { id: editing === 'new' ? null : editing.id, input },
              {
                onSuccess: (r) => {
                  toast(editing === 'new' ? `${r.name} created` : `${r.name} updated`, 'success')
                  setEditing(null)
                },
                onError: () => toast('Could not save this tax.', 'error'),
              },
            )
          }
        />
      ) : null}
    </Stack>
  )
}

/** One toggle row in the "Tax settings" card (Figma 208:58142), bound to /owner/business/settings. */
function TaxPrefRow({
  title,
  hint,
  checked,
  onChange,
  disabled,
  divider = true,
}: {
  title: string
  hint: string
  checked: boolean
  onChange: (v: boolean) => void
  disabled?: boolean
  divider?: boolean
}) {
  return (
    <>
      {divider ? <Divider /> : null}
      <Box px={4} py={4}>
        <Row gap={4} align="center">
          <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
            <Text weight="medium">{title}</Text>
            <Text size="body-sm" tone="text-muted">
              {hint}
            </Text>
          </Stack>
          <Switch checked={checked} onCheckedChange={onChange} disabled={disabled} aria-label={title} />
        </Row>
      </Box>
    </>
  )
}
