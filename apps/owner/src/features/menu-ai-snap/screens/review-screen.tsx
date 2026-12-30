import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Box, Button, Center, Flex, Row, Spinner, Stack, Text, useBreakpoint, useToast } from '@servd/ui'
import { Camera, Check, ChevronDown, ChevronRight, Clock, Plus, X } from '@icons'
import { fetchAiSnapJob, publishAiSnapJob } from '../api/use-aisnap'
import type { AiSnapJobView, AiSnapSelection } from '../types/aisnap'
import { NeedsCheckDialog } from '../widgets/needs-check-dialog'
import { SourcePhotoTile } from '../widgets/source-photo-tile'

/* ── Local editable mirror of the real extracted tree ──────────────── */

interface Dish {
  categoryIndex: number
  dishIndex: number
  name: string
  priceMinor: number
  confidence: number
  flags: string[]
  included: boolean
}

interface Category {
  name: string
  open: boolean
  dishes: Dish[]
}

function fromJob(job: AiSnapJobView): Category[] {
  return job.extracted
    .map((cat) => ({
      name: cat.name,
      open: true,
      dishes: cat.dishes.map((d, dishIndex) => ({
        categoryIndex: 0,
        dishIndex,
        name: d.name,
        priceMinor: Number(d.price.amount),
        confidence: d.confidence,
        flags: d.flags,
        // Anything the checks couldn't vouch for starts UNticked: the owner opts it in after a look, so a
        // wrong price is never published by default.
        included: !d.flags.some((f) => UNTRUSTED_FLAGS.includes(f)),
      })),
    }))
    .map((cat, categoryIndex) => ({
      ...cat,
      dishes: cat.dishes.map((d) => ({ ...d, categoryIndex })),
    }))
}

const naira = (minor: number) => `₦${Math.round(minor / 100).toLocaleString('en-NG')}`

const FLAG_LABEL: Record<string, string> = {
  low_confidence: 'Double-check this one',
  no_price: 'No price found',
  price_unverified: 'Price read differently twice. Check it',
  price_mismatch: 'Price may not match the menu. Check it',
}

/** Flags that mean the extracted price/name can't be trusted — those dishes start unselected. */
const UNTRUSTED_FLAGS = ['price_unverified', 'price_mismatch', 'no_price']

/* ── Inline edit ───────────────────────────────────────────────────── */

function InlineEdit({
  value,
  onSave,
  label,
  weight = 'normal',
  size = 'body-lg',
}: {
  value: string
  onSave: (v: string) => void
  label: string
  weight?: 'normal' | 'medium' | 'semibold'
  size?: 'body-lg' | 'body-sm'
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)

  if (!editing) {
    return (
      <Box
        as="button"
        onClick={() => {
          setDraft(value)
          setEditing(true)
        }}
        radius="input"
        style={{ textAlign: 'left', cursor: 'text', maxWidth: '100%', paddingInline: 4, paddingBlock: 2, background: 'transparent' }}
      >
        <Text size={size} weight={weight} truncate>
          {value}
        </Text>
      </Box>
    )
  }

  const commit = () => {
    setEditing(false)
    if (draft.trim() && draft !== value) onSave(draft.trim())
  }

  return (
    <input
      autoFocus
      aria-label={label}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') commit()
        if (e.key === 'Escape') setEditing(false)
      }}
      style={{
        width: 220,
        maxWidth: '100%',
        borderRadius: 6,
        border: '1.5px solid var(--color-brand)',
        background: 'var(--color-panel-bg)',
        paddingInline: 8,
        paddingBlock: 2,
        outline: 'none',
        font: 'inherit',
        fontSize: size === 'body-sm' ? 13 : 15,
        fontWeight: weight === 'normal' ? 400 : weight === 'medium' ? 500 : 600,
      }}
    />
  )
}

function PriceCell({ dish, onSave }: { dish: Dish; onSave: (priceMinor: number) => void }) {
  const parse = (v: string) => Math.round(Number(v.replace(/[^\d.]/g, '')) * 100)
  const noPrice = dish.flags.includes('no_price')

  if (noPrice) {
    return (
      <label
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 2,
          borderRadius: 6,
          border: '1.5px solid var(--color-warning)',
          background: 'var(--color-panel-bg)',
          paddingInline: 10,
          paddingBlock: 6,
        }}
      >
        <Text size="body-lg">₦</Text>
        <input
          defaultValue={dish.priceMinor ? (dish.priceMinor / 100).toLocaleString('en-NG') : ''}
          placeholder="0"
          inputMode="decimal"
          aria-label={`Price for ${dish.name}`}
          onBlur={(e) => e.target.value && onSave(parse(e.target.value))}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          style={{ width: 70, background: 'transparent', border: 'none', outline: 'none', font: 'inherit', fontSize: 15 }}
        />
      </label>
    )
  }

  return (
    <InlineEdit
      label={`Price for ${dish.name}`}
      value={dish.priceMinor ? `from ${naira(dish.priceMinor)}` : '—'}
      onSave={(v) => parse(v) > 0 && onSave(parse(v))}
    />
  )
}

/* ── Rows ──────────────────────────────────────────────────────────── */

const GRID = 'minmax(220px, 1.4fr) minmax(140px, 1fr) 120px 110px'

function DishRow({ dish, onChange }: { dish: Dish; onChange: (patch: Partial<Dish>) => void }) {
  const flagged = dish.flags.length > 0
  return (
    <Box
      style={{
        display: 'grid',
        gridTemplateColumns: GRID,
        alignItems: 'center',
        columnGap: 16,
        paddingInline: 20,
        paddingBlock: 14,
        borderTop: '1px solid var(--color-border)',
        background: flagged ? 'var(--color-warning-bg)' : undefined,
      }}
    >
      {/* Dish + prep */}
      <Row gap={3} align="center" style={{ minWidth: 0 }}>
        <input
          type="checkbox"
          checked={dish.included}
          onChange={(e) => onChange({ included: e.target.checked })}
          aria-label={`Include ${dish.name}`}
          style={{ width: 16, height: 16, flexShrink: 0, accentColor: 'var(--color-brand)' }}
        />
        <span style={{ display: 'flex', flexShrink: 0, color: 'var(--color-text-muted)' }}>
          <Camera size={18} />
        </span>
        <Stack gap={1} style={{ minWidth: 0 }}>
          <InlineEdit label="Dish name" value={dish.name} onSave={(name) => onChange({ name })} weight="medium" />
          <Row gap={1} align="center" style={{ paddingInline: 4 }}>
            <Clock size={12} />
            <Text size="body-sm" tone="text-muted">
              15 mins
            </Text>
          </Row>
        </Stack>
      </Row>

      {/* Flags */}
      <Box style={{ minWidth: 0 }}>
        {dish.flags.length ? (
          <Row gap={2} style={{ flexWrap: 'wrap' }}>
            {dish.flags.map((f) => (
              <span
                key={f}
                style={{
                  borderRadius: 6,
                  background: 'var(--color-warning-bg)',
                  border: '1px solid var(--color-warning-border)',
                  color: 'var(--color-warning)',
                  paddingInline: 8,
                  paddingBlock: 3,
                  fontSize: 13,
                  whiteSpace: 'nowrap',
                }}
              >
                {FLAG_LABEL[f] ?? f}
              </span>
            ))}
          </Row>
        ) : (
          <Text size="body-lg" tone="text-muted">
            —
          </Text>
        )}
      </Box>

      {/* Price */}
      <Box>
        <PriceCell dish={dish} onSave={(priceMinor) => onChange({ priceMinor })} />
      </Box>

      {/* Status */}
      <Box>
        {flagged ? (
          <Text size="body-sm" style={{ color: 'var(--color-warning)', whiteSpace: 'nowrap' }}>
            Check price
          </Text>
        ) : (
          <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 22, height: 22, borderRadius: 999, background: 'var(--color-positive)', color: '#fff' }}>
            <Check size={14} />
          </span>
        )}
      </Box>
    </Box>
  )
}

function CategoryHeader({
  category,
  onToggle,
  onRename,
}: {
  category: Category
  onToggle: () => void
  onRename: (name: string) => void
}) {
  const count = category.dishes.filter((d) => d.included).length
  const allGood = category.dishes.every((d) => d.flags.length === 0)
  const collapsedSummary = !category.open && allGood
  return (
    <Row
      gap={2}
      align="center"
      style={{ paddingInline: 20, paddingBlock: collapsedSummary ? 12 : 10, borderTop: '1px solid var(--color-border)' }}
    >
      <Box
        as="button"
        onClick={onToggle}
        aria-expanded={category.open}
        aria-label={`${category.open ? 'Collapse' : 'Expand'} ${category.name}`}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 16, height: 16, flexShrink: 0, color: 'var(--color-text-muted)', cursor: 'pointer', background: 'transparent' }}
      >
        {category.open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </Box>
      <InlineEdit label="Category name" value={category.name} onSave={onRename} weight="semibold" />
      <Box as="button" onClick={onToggle} style={{ flex: 1, textAlign: 'left', background: 'transparent', cursor: 'pointer' }}>
        <Text size="body-sm" tone="text-muted">
          {count} {count === 1 ? 'dish' : 'dishes'}
          {collapsedSummary ? ' · all look good' : ''}
        </Text>
      </Box>
      {collapsedSummary ? (
        <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 22, height: 22, borderRadius: 999, background: 'var(--color-positive)', color: '#fff' }}>
          <Check size={14} />
        </span>
      ) : null}
    </Row>
  )
}

/* ── Screen ────────────────────────────────────────────────────────── */

/**
 * @route /owner/menu/ai-snap/review
 *
 * Step 3: review the extracted dishes, grouped by category, before publishing. Every name, price and
 * category is inline-editable; dishes the vision provider was unsure about carry a flag and an amber
 * row. Publish sends the kept dishes' selections to the real job. Built off the job's real
 * `extracted` tree — variation/add-on columns from the Figma aren't shown because the backend's
 * `AiSnapDish` has no such fields (FLAG-15).
 *
 * @figma-key owner.aisnap-review  (ai-engineering/figma/manifest.json — generated by `pnpm figma annotate`)
 * @figma-frame 4087:41469 ai-snap-review/desktop/light
 * @figma-frame 6060:31104 published-to-lunch-menu/desktop/light
 * @figma-frame 6060:30827 review-publish-with-checks-left/desktop/light
 * @figma-frame 2076:12367 ai-snap-review/tablet/light
 * @figma-frame 2076:12093 ai-snap-review/mobile/light
 * @figma-frame 2004:9462 ai-snap-review/desktop/dark
 * @figma-frame 2092:27788 ai-snap-review/tablet/dark
 * @figma-frame 2092:27496 ai-snap-review/mobile/dark
 */
export function AiSnapReviewScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { toast } = useToast()
  const state = location.state as { menuName?: string; jobId?: string } | null
  const menuName = state?.menuName ?? 'Lunch menu'
  const jobId = state?.jobId
  const isPhone = useBreakpoint() === 'base'

  const [job, setJob] = useState<AiSnapJobView | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [publishing, setPublishing] = useState(false)
  const [checkOpen, setCheckOpen] = useState(false)
  const loadedJobId = useRef<string | null>(null)

  useEffect(() => {
    if (!jobId) {
      navigate(ROUTES.OWNER.MENU_AI_SNAP.absPath, { replace: true })
      return
    }
    if (loadedJobId.current === jobId) return
    let cancelled = false
    setLoading(true)
    fetchAiSnapJob(jobId)
      .then((j) => {
        if (cancelled || !j) return
        loadedJobId.current = jobId
        setJob(j)
        setCategories(fromJob(j))
      })
      .catch(() => {
        if (cancelled) return
        toast('Couldn’t load this menu. Start again from your photos.', 'error')
        navigate(ROUTES.OWNER.MENU_AI_SNAP.absPath, { replace: true })
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [jobId, navigate, toast])

  const updateDish = (ci: number, di: number, patch: Partial<Dish>) =>
    setCategories((prev) =>
      prev.map((c, i) =>
        i === ci ? { ...c, dishes: c.dishes.map((d) => (d.dishIndex === di ? { ...d, ...patch } : d)) } : c,
      ),
    )

  const dishes = categories.flatMap((c) => c.dishes)
  const included = dishes.filter((d) => d.included)
  const flaggedCount = included.filter((d) => d.flags.length > 0).length

  /** Publish asks first when flagged dishes are still included ("N dishes still need a quick check"). */
  function requestPublish() {
    if (flaggedCount > 0) setCheckOpen(true)
    else void publish()
  }

  async function publish() {
    if (!job || included.length === 0 || publishing) return
    setCheckOpen(false)
    setPublishing(true)
    try {
      const selections: AiSnapSelection[] = included.map((d) => ({
        categoryIndex: d.categoryIndex,
        dishIndex: d.dishIndex,
        name: d.name,
        priceMinor: d.priceMinor,
      }))
      await publishAiSnapJob(job.id, selections)
      toast(`Published ${included.length} ${included.length === 1 ? 'dish' : 'dishes'}.`, 'success')
      navigate(ROUTES.OWNER.MENU.absPath)
    } catch {
      toast('Couldn’t publish those dishes. Try again.', 'error')
    } finally {
      setPublishing(false)
    }
  }

  if (loading) {
    return (
      <Center style={{ minHeight: '100dvh', background: 'var(--color-panel-bg)' }}>
        <Spinner size="lg" />
      </Center>
    )
  }

  return (
    <Box style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh', background: 'var(--color-panel-bg)' }}>
      {/* Top bar */}
      <Box
        as="header"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          paddingInline: 24,
          paddingBlock: 12,
          borderBottom: '1px solid var(--color-border)',
          background: 'var(--color-panel-bg)',
        }}
      >
        <Box
          as="button"
          onClick={() => navigate(ROUTES.OWNER.MENU_ADD.absPath)}
          aria-label="Close"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, flexShrink: 0, borderRadius: 8, color: 'var(--color-text-muted)', cursor: 'pointer' }}
        >
          <X size={20} />
        </Box>
        <Text size="sm" tone="text-muted" truncate style={{ minWidth: 0, flex: 1 }}>
          {menuName} · AI Snap
        </Text>
        <Button variant="secondary" size="sm" onClick={() => navigate(ROUTES.OWNER.MENU.absPath)}>
          Save as draft
        </Button>
        <Button size="sm" loading={publishing} disabled={included.length === 0} onClick={requestPublish}>
          Publish {included.length} {included.length === 1 ? 'dish' : 'dishes'} to {menuName}
        </Button>
      </Box>

      {/* Body */}
      <Box style={{ width: '100%', flex: 1, paddingInline: 'clamp(24px, 5vw, 80px)', paddingTop: 40, paddingBottom: 80 }}>
        <Box style={{ marginInline: 'auto', width: '100%', maxWidth: 1180 }}>
          {/* Summary */}
          <Stack gap={3} align="center">
            <Row gap={2} align="center" aria-hidden>
              <span style={{ color: 'var(--color-positive)', display: 'flex' }}>
                <Camera size={20} />
              </span>
              <ChevronRight size={16} />
              <span style={{ color: 'var(--color-brand)', display: 'flex' }}>
                <Check size={18} />
              </span>
            </Row>
            <Text as="h1" size="heading" weight="medium" align="center">
              Review your menu
            </Text>
            <Row gap={5} align="center" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
              <Row gap={2} align="center">
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: 999, background: 'var(--color-positive)', color: '#fff' }}>
                  <Check size={13} />
                </span>
                <Text size="body-lg">
                  {dishes.length} {dishes.length === 1 ? 'dish' : 'dishes'} found
                </Text>
              </Row>
              <Text size="body-lg" tone="text-muted">
                {categories.length} {categories.length === 1 ? 'category' : 'categories'}
              </Text>
              {flaggedCount > 0 ? (
                <Row gap={2} align="center">
                  <Clock size={16} />
                  <Text size="body-lg" style={{ color: 'var(--color-warning)' }}>
                    {flaggedCount} need{flaggedCount === 1 ? 's' : ''} a quick check
                  </Text>
                </Row>
              ) : null}
            </Row>
          </Stack>

          <Box style={{ height: 28 }} />

          {/* Photos beside the dish table on tablet/desktop; on phone the photos sit full-width above
             the table (as a horizontal strip) so the dense dish table gets the whole viewport width
             — it still scrolls horizontally inside its own card if narrower than its columns. */}
          <Flex
            direction={isPhone ? 'col' : 'row'}
            gap={6}
            align={isPhone ? 'stretch' : 'start'}
            wrap={!isPhone}
          >
            {/* Photos column (row on phone) */}
            <Stack gap={3} style={isPhone ? undefined : { width: 150, flexShrink: 0 }}>
              <Text size="body-sm" weight="semibold">
                Photos ({job?.sourceImageRefs.length ?? 0})
              </Text>
              <Flex direction={isPhone ? 'row' : 'col'} gap={3} wrap={isPhone}>
                {(job?.sourceImageRefs ?? []).map((ref, i) => (
                  <SourcePhotoTile key={ref} src={ref} page={i + 1} {...(isPhone ? { width: 108 } : {})} />
                ))}
                <Box
                  as="button"
                  radius="card"
                  onClick={() => navigate(ROUTES.OWNER.MENU_AI_SNAP.absPath, { state: { menuName } })}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                    aspectRatio: '3 / 4',
                    width: isPhone ? 108 : undefined,
                    flexShrink: 0,
                    border: '1px dashed var(--color-border-focus)',
                    background: 'var(--color-info-bg)',
                    color: 'var(--color-text-link)',
                    cursor: 'pointer',
                  }}
                >
                  <Plus size={18} />
                  <Text size="body-sm" weight="medium" tone="text-link" align="center">
                    Add more photos
                  </Text>
                </Box>
              </Flex>
            </Stack>

            {/* Table */}
            <Box border="border" radius="card" style={{ flex: 1, minWidth: 0, width: '100%', overflowX: 'auto' }}>
              <Box
                bg="page"
                style={{
                  display: 'grid',
                  gridTemplateColumns: GRID,
                  columnGap: 16,
                  paddingInline: 20,
                  paddingBlock: 12,
                }}
              >
                <Text size="body-sm" tone="text-muted">Dish</Text>
                <Text size="body-sm" tone="text-muted">Flags</Text>
                <Text size="body-sm" tone="text-muted">Price</Text>
                <Text size="body-sm" tone="text-muted">Status</Text>
              </Box>
              {categories.map((c, ci) => (
                <Box key={`${c.name}-${ci}`}>
                  <CategoryHeader
                    category={c}
                    onToggle={() => setCategories((prev) => prev.map((x, i) => (i === ci ? { ...x, open: !x.open } : x)))}
                    onRename={(name) => setCategories((prev) => prev.map((x, i) => (i === ci ? { ...x, name } : x)))}
                  />
                  {c.open
                    ? c.dishes.map((d) => (
                        <DishRow key={`${ci}-${d.dishIndex}`} dish={d} onChange={(patch) => updateDish(ci, d.dishIndex, patch)} />
                      ))
                    : null}
                </Box>
              ))}
            </Box>
          </Flex>

          <Box style={{ height: 24 }} />
          <Text size="body-sm" tone="text-muted" align="center">
            Click any cell to edit. Uncheck a dish to leave it out. Dishes with a flag need a quick check before publishing.
          </Text>
        </Box>
      </Box>
      <NeedsCheckDialog
        open={checkOpen}
        publishing={publishing}
        items={included
          .filter((d) => d.flags.length > 0)
          .map((d) => ({ key: `${d.categoryIndex}-${d.dishIndex}`, name: d.name, reason: FLAG_LABEL[d.flags[0] ?? ''] ?? 'Double-check this one' }))}
        onPublishAnyway={() => void publish()}
        onCheck={() => setCheckOpen(false)}
      />
    </Box>
  )
}
