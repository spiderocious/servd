import { Button, FieldLabel, Input, MultiSelect, Row, Select, SlugInput, Spacer, Stack, Text, Textarea } from '@servd/ui'
import { Shuffle, Sparkles } from '@icons'
import type { TableMenuGroup } from '../../api/use-tables'
import { CTA_OPTIONS } from '../../helpers/qr-style'
import { sanitizeSlug } from '../../helpers/slug'
import type { TableDraftApi } from '../../utils/use-table-draft'
import { groupWhen } from '../../widgets/menu-group-checklist'
import { SwitchRow } from '../../widgets/switch-row'

export interface DetailsFieldsProps {
  groups: TableMenuGroup[]
  draftApi: TableDraftApi
  /** The link's fixed host part, e.g. "getservd.io/m". */
  domain: string
  /** "Accept orders" mirrors the table's status (not part of the autosaved draft: pausing is immediate). */
  accepting: boolean
  onAcceptingChange: (accepting: boolean) => void
  onSuggestSlug: () => void
  onShuffleSlug: () => void
}

/** The left column of the details modal (Figma "Details"): menu groups, table link, QR label + call to
 * action, note for staff and the two ordering switches. */
export function DetailsFields({ groups, draftApi, domain, accepting, onAcceptingChange, onSuggestSlug, onShuffleSlug }: Readonly<DetailsFieldsProps>) {
  const { draft, update, updateQr, slugStatus, slugText } = draftApi
  const ctaOptions: string[] = (CTA_OPTIONS as readonly string[]).includes(draft.qr.cta) ? [...CTA_OPTIONS] : [...CTA_OPTIONS, draft.qr.cta]
  const slugBad = slugStatus === 'taken' || slugStatus === 'invalid'

  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <FieldLabel htmlFor="details-groups" help="Which of your menus guests at this table can order from. None ticked = all of them.">
          Menu groups on this table
        </FieldLabel>
        <MultiSelect
          id="details-groups"
          label="Menu groups on this table"
          placeholder="All menus"
          emptyText="No menu groups yet."
          options={groups.map((g) => ({ value: g.id, label: g.name, description: groupWhen(g) }))}
          values={draft.menuGroupIds}
          onChange={(menuGroupIds) => update({ menuGroupIds })}
        />
        <Text size="body-sm" tone="text-muted">
          ↳  Guests see each group as a tab while it is on
        </Text>
      </Stack>

      <Stack gap={2}>
        <Row gap={3} align="center">
          <FieldLabel htmlFor="details-slug" help="The short link printed under the code. Guests can type it in if their camera won't scan.">
            Table link
          </FieldLabel>
          <Spacer grow />
          <Button variant="ghost" size="sm" iconOnly aria-label="Shuffle the link" onClick={onShuffleSlug}>
            <Shuffle size={18} aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="sm" iconOnly aria-label="Suggest a link from the table’s name" onClick={onSuggestSlug}>
            <Sparkles size={18} aria-hidden="true" />
          </Button>
        </Row>
        <SlugInput
          id="details-slug"
          domain={domain}
          value={draft.slug}
          onChange={(v) => update({ slug: sanitizeSlug(v) })}
          status={slugStatus}
          statusText={slugText}
          placeholder="e.g. peppersoup-t04"
          aria-label="Table link"
        />
        {slugBad ? (
          <Text size="body-sm" tone="text-danger" role="alert">
            {slugText}
          </Text>
        ) : (
          <Text size="body-sm" tone="text-muted">
            ↳  Printed under the code so guests can type it in if their camera won’t scan.
          </Text>
        )}
      </Stack>

      <Row gap={3} align="start">
        <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
          <FieldLabel htmlFor="details-qr-label">Label on the QR</FieldLabel>
          <Input id="details-qr-label" value={draft.qr.label} maxLength={40} onChange={(e) => updateQr({ label: e.target.value })} />
        </Stack>
        <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
          <FieldLabel htmlFor="details-qr-cta">Call to action</FieldLabel>
          <Select id="details-qr-cta" value={draft.qr.cta} onChange={(e) => updateQr({ cta: e.target.value })}>
            {ctaOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </Stack>
      </Row>

      <Stack gap={2}>
        <FieldLabel htmlFor="details-note" hint="(optional)" help="Only your staff see this.">
          Note for staff
        </FieldLabel>
        <Textarea id="details-note" rows={3} maxLength={200} value={draft.note} onChange={(e) => update({ note: e.target.value })} />
      </Stack>

      <Stack gap={4}>
        <SwitchRow
          label="Accept orders from this table"
          help="Turn off to pause ordering without reprinting the QR. Guests who scan it are asked to call a waiter."
          checked={accepting}
          onChange={onAcceptingChange}
        />
        <SwitchRow
          label="Ask for guest details"
          help="Guests are invited to share their name and phone when ordering — both optional, and they see why before they share. Appears in Customers."
          checked={draft.requireGuestName}
          onChange={(requireGuestName) => update({ requireGuestName })}
        />
        <Stack gap={2}>
          <FieldLabel
            htmlFor="details-pay-timing"
            help="“After service” is the dine-in default. “Before service” asks guests to pay in-app before the kitchen gets the order."
          >
            When guests pay
          </FieldLabel>
          <Select
            id="details-pay-timing"
            value={draft.payTiming}
            onChange={(e) => update({ payTiming: e.target.value === 'before' ? 'before' : 'after' })}
          >
            <option value="after">After service</option>
            <option value="before">Before service</option>
          </Select>
        </Stack>
      </Stack>
    </Stack>
  )
}
