// @figma-part "Sheet · New table" (owner.tables)
import { useMemo, useState } from 'react'
import { ENV } from '@servd/api'
import { Banner, Button, Sheet, StepBars, useToast } from '@servd/ui'
import { useBusinessProfile } from '../../../app/shell/api/use-business'
import { useCreateTableFlow, type NewTableResult } from '../api/use-create-table-flow'
import { useTableMenuGroups } from '../api/use-tables'
import { displayLink } from '../helpers/qr-link'
import { suggestSlug } from '../helpers/slug'
import { tableTag } from '../helpers/table-tag'
import type { OwnerArea, QrStyle } from '../types/tables'
import { apiErrorMessage } from '../utils/api-error-message'
import { initialNewTableForm, NEW_TABLE_STEPS, type NewTableForm } from './new-table/new-table-form'
import { StepDetails } from './new-table/step-details'
import { StepOrdering } from './new-table/step-ordering'
import { StepQr } from './new-table/step-qr'

export interface NewTableSheetProps {
  areas: OwnerArea[]
  /** The branch the table belongs to (the default/sole branch). The backend rejects an empty one. */
  branchId: string
  branchName: string
  onClose: () => void
  /** The table was created. `areaName` is the chosen area's name, for the success panel's copy. */
  onCreated: (result: NewTableResult, areaName: string | null) => void
}

/**
 * The 3-step "New table" flow (Figma 2164:13813 → 14262 → 14740): (1) table details, (2) how guests order from
 * it, (3) style the QR — then it creates the table, pins its menu groups and, when ordering is switched off,
 * pauses it. A right-hand sheet on tablet/desktop, a full-screen page on phone, with a sticky footer.
 */
export function NewTableSheet({ areas, branchId, branchName, onClose, onCreated }: Readonly<NewTableSheetProps>) {
  const { toast } = useToast()
  const create = useCreateTableFlow()
  const groupsQ = useTableMenuGroups()
  const businessQ = useBusinessProfile()

  const [step, setStep] = useState(0)
  const [form, setForm] = useState<NewTableForm>(initialNewTableForm)
  const [nameError, setNameError] = useState<string | undefined>()
  const patch = (p: Partial<NewTableForm>) => setForm((f) => ({ ...f, ...p }))
  const patchQr = (p: Partial<QrStyle>) => setForm((f) => ({ ...f, qr: { ...f.qr, ...p } }))

  const groups = useMemo(() => groupsQ.data ?? [], [groupsQ.data])
  // Until the owner changes the ticks, the live groups are the ones shown ticked.
  const selectedGroupIds = form.menuGroupsTouched ? form.menuGroupIds : groups.filter((g) => g.live).map((g) => g.id)

  const name = form.label.trim()
  const tag = tableTag(name)
  const areaName = areas.find((a) => a.id === form.areaId)?.name ?? null
  const slug = suggestSlug(businessQ.data?.name ?? '', tag)
  const previewUrl = `${ENV.GUEST_LINK_BASE}/${slug || 'your-table'}`

  function next() {
    if (step === 0 && !name) {
      setNameError('Give the table a name, e.g. “Table 8”.')
      return
    }
    setStep((s) => s + 1)
  }

  function submit() {
    create.mutate(
      {
        input: {
          branchId,
          areaId: form.areaId || null,
          label: name,
          tag,
          note: form.note.trim() || null,
          seats: form.seats,
          slug,
          qrStyle: form.qr,
          requireGuestName: form.requireGuestName,
          payTiming: form.payTiming,
        },
        menuGroupIds: form.menuGroupsTouched ? form.menuGroupIds : [],
        acceptOrders: form.acceptOrders,
      },
      {
        onSuccess: (result) => {
          result.warnings.forEach((w) => toast(w, 'info'))
          onCreated(result, areaName)
        },
      },
    )
  }

  const meta = [areaName, `${form.seats} ${form.seats === 1 ? 'seat' : 'seats'}`, branchName].filter(Boolean).join(' · ')
  const current = NEW_TABLE_STEPS[step] ?? NEW_TABLE_STEPS[0]

  const footer =
    step === 0 ? (
      <>
        <Button variant="secondary" weight="medium" onClick={onClose}>
          Cancel
        </Button>
        <Button weight="medium" onClick={next}>
          Continue
        </Button>
      </>
    ) : (
      <>
        <Button variant="secondary" weight="medium" onClick={() => setStep((s) => s - 1)} disabled={create.isPending}>
          Back
        </Button>
        {step < 2 ? (
          <Button weight="medium" onClick={next}>
            Continue
          </Button>
        ) : (
          <Button weight="medium" onClick={submit} loading={create.isPending}>
            Create table &amp; QR
          </Button>
        )}
      </>
    )

  return (
    <Sheet
      open
      onClose={onClose}
      title="New table"
      subtitle={`Step ${step + 1} of ${NEW_TABLE_STEPS.length} · ${current.subtitle}`}
      belowHeader={<StepBars steps={NEW_TABLE_STEPS.map((s) => ({ label: s.label }))} current={step} />}
      footer={footer}
    >
      {create.isError ? (
        <div style={{ marginBottom: 16 }}>
          <Banner type="negative" message={apiErrorMessage(create.error, 'Could not create the table.')} />
        </div>
      ) : null}
      {step === 0 ? (
        <StepDetails
          form={form}
          areas={areas}
          {...(nameError ? { nameError } : {})}
          onChange={(p) => {
            if (p.label !== undefined) setNameError(undefined)
            patch(p)
          }}
        />
      ) : null}
      {step === 1 ? (
        <StepOrdering
          form={form}
          groups={groups}
          selectedGroupIds={selectedGroupIds}
          summary={{ tag: tag || 'T', name, meta }}
          onChange={patch}
          onEditDetails={() => setStep(0)}
        />
      ) : null}
      {step === 2 ? (
        <StepQr url={previewUrl} link={displayLink(previewUrl)} tableLabel={name} style={form.qr} onChange={patchQr} />
      ) : null}
    </Sheet>
  )
}
