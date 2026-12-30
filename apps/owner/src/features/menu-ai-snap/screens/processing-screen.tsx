import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Box, Row, ServdMark, Spinner, Stack, Text } from '@servd/ui'
import { Camera, Check, CheckCircle2, Clock, Eye, Pencil } from '@icons'
import { useAiSnapJob } from '../api/use-aisnap'
import { ReadFailedView, type ReadFailureKind } from '../widgets/read-failed-view'

type StepStatus = 'done' | 'running' | 'pending'

const TIPS: { icon: React.ReactNode; body: string }[] = [
  { icon: <Camera size={20} />, body: 'You can add more photos on the next screen if we missed a page.' },
  { icon: <Pencil size={20} />, body: 'Every dish is editable on the next screen, so you can fix any name or price.' },
  { icon: <CheckCircle2 size={20} />, body: 'Nothing goes live until you publish. Guests won’t see the menu while you review.' },
  { icon: <Clock size={20} />, body: 'Add prep times to your dishes so guests know how long their order will take.' },
  { icon: <Eye size={20} />, body: 'Dishes we’re unsure about are flagged so you can check them first.' },
]

const STEP_MS = 1100
const TIP_MS = 4000

/**
 * @figma-screen Owner · Menu · AI Snap · Processing
 * @figma-node   2216:17922
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2216-17922
 * @figma-verified 2026-12-19
 * @route /owner/menu/ai-snap/processing
 *
 * Step 2 (centered, no sidebar): the extraction animation. Steps advance on a fixed cadence while we
 * poll the real job; the mock vision provider resolves synchronously, so the job is usually already
 * `review` by the first poll. On `review`/`published` we move to the review screen; on `failed` we
 * toast and return to the photos step.
 */
export function AiSnapProcessingScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as { menuName?: string; groupId?: string; jobId?: string; photoCount?: number } | null
  const menuName = state?.menuName ?? 'Lunch menu'
  const groupId = state?.groupId
  const jobId = state?.jobId
  const photoCount = state?.photoCount ?? 3
  const photos = `${photoCount} photo${photoCount === 1 ? '' : 's'}`

  const labels = [
    `Reading your ${photos}`,
    'Finding dishes and prices',
    'Sorting dishes into categories',
    'Spotting variations and add-ons',
    'Double-checking prices',
  ]

  const [current, setCurrent] = useState(0)
  const [tip, setTip] = useState(0)
  const navigatedRef = useRef(false)
  const [failure, setFailure] = useState<ReadFailureKind | null>(null)

  const jobQ = useAiSnapJob(jobId, true)
  const job = jobQ.data ?? null

  // Guard: no job id means the flow was entered directly — bounce to the photos step.
  useEffect(() => {
    if (!jobId) navigate(ROUTES.OWNER.MENU_AI_SNAP.absPath, { replace: true })
  }, [jobId, navigate])

  // React to the job's terminal states.
  useEffect(() => {
    if (!job || navigatedRef.current) return
    if (job.status === 'review' || job.status === 'published') {
      navigatedRef.current = true
      navigate(ROUTES.OWNER.MENU_AI_SNAP_REVIEW.absPath, { state: { menuName, groupId, jobId: job.id }, replace: true })
    } else if (job.status === 'failed') {
      navigatedRef.current = true
      setFailure(job.failureReason?.includes('not a menu') || job.failureReason?.includes('no dishes') ? 'no-dishes' : 'interrupted')
    }
  }, [job, menuName, groupId, navigate])

  // Step animation holds on the last step until the job actually resolves.
  useEffect(() => {
    if (current >= labels.length - 1) return
    const t = setTimeout(() => setCurrent((c) => c + 1), STEP_MS)
    return () => clearTimeout(t)
  }, [current, labels.length])

  useEffect(() => {
    const i = setInterval(() => setTip((t) => (t + 1) % TIPS.length), TIP_MS)
    return () => clearInterval(i)
  }, [])

  if (failure) {
    const back = () => navigate(ROUTES.OWNER.MENU_AI_SNAP.absPath, { state: { menuName, groupId }, replace: true })
    return (
      <ReadFailedView
        kind={failure}
        menuName={menuName}
        pageRefs={job?.sourceImageRefs ?? []}
        onClose={back}
        onEnterManually={() => navigate(ROUTES.OWNER.MENU_ADD_MANUAL.absPath, { state: { menuName } })}
        onRetry={back}
        onFinishLater={() => navigate(ROUTES.OWNER.MENU.absPath)}
      />
    )
  }

  const statusOf = (i: number): StepStatus => (i < current ? 'done' : i === current ? 'running' : 'pending')
  const progress = Math.min(current + 1, labels.length) / labels.length
  const currentTip = TIPS[tip] ?? TIPS[0]!

  return (
    <Box
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: '100dvh',
        background: 'var(--color-panel-bg)',
        paddingInline: 'clamp(24px, 6vw, 96px)',
        paddingTop: 40,
        paddingBottom: 48,
      }}
    >
      {/* Lockup + step dots */}
      <Row align="center" style={{ width: '100%' }}>
        <Row gap={2} align="center">
          <ServdMark size={22} />
          <Text size="lg" weight="semibold">
            Servd
          </Text>
        </Row>
        <span style={{ flex: 1 }} />
        <Row gap={2} align="center" aria-label="Step 2 of 3">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                height: 8,
                borderRadius: 99,
                width: i === 1 ? 18 : 8,
                background: i === 1 ? 'var(--color-text-muted)' : 'var(--color-border)',
              }}
            />
          ))}
        </Row>
      </Row>

      <Box style={{ width: '100%', maxWidth: 528, marginTop: 'min(150px, 12vh)' }}>
        <Stack gap={2} align="center">
          <Text as="h1" size="heading" weight="medium" align="center">
            Reading your menu…
          </Text>
          <Text size="sm" tone="text-muted" align="center">
            Pulling dishes from {photos} of your {menuName}
          </Text>
        </Stack>

        <Box style={{ height: 28 }} />

        {/* Progress bar */}
        <Box
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          style={{ position: 'relative', height: 8, width: '100%', borderRadius: 99, overflow: 'hidden', background: 'var(--color-page-bg)' }}
        >
          <Box
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: 8,
              borderRadius: 99,
              background: 'var(--color-brand)',
              width: `${progress * 100}%`,
              transition: 'width 500ms ease-out',
            }}
          />
        </Box>

        <Box style={{ height: 32 }} />

        {/* Checklist */}
        <Box border="border" radius="card" style={{ paddingInline: 24, paddingBlock: 22 }}>
          <Stack gap={4}>
            {labels.map((label, i) => {
              const status = statusOf(i)
              return (
                <Row key={label} gap={3} align="center">
                  <span style={{ display: 'flex', flexShrink: 0, width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}>
                    {status === 'done' ? (
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: 999, background: 'var(--color-positive)', color: '#fff' }}>
                        <Check size={13} />
                      </span>
                    ) : status === 'running' ? (
                      <Spinner size="sm" />
                    ) : (
                      <span style={{ width: 16, height: 16, borderRadius: 999, border: '2px solid var(--color-border-strong)' }} />
                    )}
                  </span>
                  <Text
                    size="sm"
                    weight={status === 'running' ? 'medium' : 'normal'}
                    tone={status === 'running' ? 'text-link' : status === 'pending' ? 'text-muted' : 'text'}
                  >
                    {label}
                  </Text>
                </Row>
              )
            })}
          </Stack>
        </Box>

        <Box style={{ height: 28 }} />

        {/* Did you know? */}
        <Box radius="card" style={{ background: 'var(--color-info-bg)', paddingInline: 24, paddingTop: 22, paddingBottom: 18 }}>
          <Stack gap={4} align="center">
            <Row gap={4} align="center" style={{ width: '100%' }} aria-live="polite">
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, flexShrink: 0, borderRadius: 10, background: 'var(--color-panel-bg)', color: 'var(--color-brand)' }}>
                {currentTip.icon}
              </span>
              <Stack gap={1} style={{ minWidth: 0, flex: 1 }}>
                <Text size="sm" weight="semibold">
                  Did you know?
                </Text>
                <Text size="sm" tone="text-muted">
                  {currentTip.body}
                </Text>
              </Stack>
            </Row>
            <Row gap={2} align="center">
              {TIPS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show tip ${i + 1}`}
                  onClick={() => setTip(i)}
                  style={{ height: 6, borderRadius: 99, width: i === tip ? 18 : 6, background: 'var(--color-brand)', opacity: i === tip ? 1 : 0.25, cursor: 'pointer', border: 'none' }}
                />
              ))}
            </Row>
          </Stack>
        </Box>
      </Box>
    </Box>
  )
}
