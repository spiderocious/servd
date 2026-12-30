import { useRef, useState } from 'react'
import { Box, Button, PageCamera, PageGrid, Row, SnapTipsCard, Stack, Text } from '@servd/ui'
import type { PageGridItem } from '@servd/ui'
import { Camera, ImageIcon, Sparkles, X } from '@icons'
import { MAX_FILES, validateSourceFiles } from '../helpers/validate-source-files'
import type { useDraftSession, DraftPhoto } from '../api/use-draft-session'

type Session = ReturnType<typeof useDraftSession>

const PHONE_TIPS = ['Lay the menu flat, in good light', 'One page per photo, every price in the shot', 'Keep the whole page inside the box']

const toGridItem = (p: DraftPhoto): PageGridItem => ({
  id: p.id,
  src: p.previewUrl,
  state: p.state === 'checking' ? 'good' : p.state,
  progress: p.progress,
})

export interface PhonePhotosFlowProps {
  session: Session
  menuName: string
  /** "Read N pages" — submit the draft. */
  onRead: () => void
  readBusy: boolean
  /** "Save and finish later" — the draft is already saved; leave the flow. */
  onSaveLater: () => void
  onClose: () => void
  onManual: () => void
}

/**
 * The phone version of AI-Snap step 1 (Figma 6060:31428 → 31452 → 31476): **intro** (tips + "Open camera") →
 * **live camera** (back camera, page-in-view hint, torch, thumbnail, Done (N)) → **"N pages added"** (3-up grid,
 * press-and-hold to reorder, Looks good / Looks blurry, a "Retake page N" banner for the first blurry page).
 * Every page uploads as it is taken and is saved on the draft. If the camera can't open, the system file picker is
 * offered instead. Shown below the tablet breakpoint; desktop keeps the dropzone screen.
 */
export function PhonePhotosFlow({ session, menuName, onRead, readBusy, onSaveLater, onClose, onManual }: Readonly<PhonePhotosFlowProps>) {
  const { photos } = session
  const [step, setStep] = useState<'intro' | 'camera' | 'pages'>(photos.length > 0 ? 'pages' : 'intro')
  const [cameraNote, setCameraNote] = useState<string | null>(null)
  const [problem, setProblem] = useState<string | null>(null)
  const shownProblem = problem ?? session.notice
  const pickRef = useRef<HTMLInputElement>(null)

  const take = (files: File[]) => {
    const { accepted, rejected } = validateSourceFiles(files, MAX_FILES - photos.length)
    setProblem(rejected.length > 0 ? rejected.map((r) => r.reason).join(' ') : null)
    if (accepted.length > 0) session.addFiles(accepted)
  }

  const blurryIndex = photos.findIndex((p) => p.state === 'blurry')
  const last = [...photos].reverse().find((p) => p.previewUrl)
  const atLimit = photos.length >= MAX_FILES

  const hiddenPicker = (
    <input
      ref={pickRef}
      type="file"
      accept="image/*,application/pdf"
      multiple
      hidden
      onChange={(e) => {
        take(Array.from(e.target.files ?? []))
        e.target.value = ''
        setStep('pages')
      }}
    />
  )

  if (step === 'camera') {
    return (
      <>
        <PageCamera
          title={`Page ${photos.length + 1} · ${menuName}`}
          count={photos.length}
          lastPreview={last?.previewUrl ?? null}
          onCapture={(f) => (atLimit ? setProblem(`You can add up to ${MAX_FILES} pages.`) : take([f]))}
          onDone={() => setStep('pages')}
          onClose={() => setStep(photos.length > 0 ? 'pages' : 'intro')}
          onUnavailable={(reason) => {
            setCameraNote(reason === 'denied' ? 'We couldn’t use your camera. You can allow it in your browser settings, or choose photos instead.' : 'This browser can’t open the camera here. Choose photos instead.')
            setStep(photos.length > 0 ? 'pages' : 'intro')
          }}
        />
        {hiddenPicker}
      </>
    )
  }

  return (
    <Box style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh', background: 'var(--color-panel-bg)' }}>
      <Row gap={3} align="center" style={{ padding: '14px 16px', borderBottom: '1px solid var(--color-border)' }}>
        <Box as="button" aria-label="Close" onClick={onClose} style={{ display: 'flex', width: 32, height: 32, alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
          <X size={20} />
        </Box>
        <Text size="sm" weight="medium" style={{ color: 'var(--color-brand)' }}>
          Step 1 of 3 · Add photos
        </Text>
      </Row>

      <Stack gap={5} style={{ flex: 1, padding: 16, paddingBottom: 140 }}>
        {step === 'intro' ? (
          <>
            <Stack gap={2}>
              <Text as="h1" size="xl" weight="medium">
                Add photos of your {menuName}
              </Text>
              <Text tone="text-muted">Take one photo per page. We read the dishes and prices, then you check them before anything goes live.</Text>
            </Stack>
            {cameraNote ? (
              <Text size="body-sm" tone="text-danger" role="alert">
                {cameraNote}
              </Text>
            ) : null}
            <SnapTipsCard tips={PHONE_TIPS} />
          </>
        ) : (
          <>
            <Stack gap={1}>
              <Text as="h1" size="xl" weight="medium">
                {`${photos.length} ${photos.length === 1 ? 'page' : 'pages'} added`}
              </Text>
              <Text size="body-sm" tone="text-muted">
                Press and hold to change the order
              </Text>
            </Stack>
            {shownProblem ? (
              <Text size="body-sm" tone="text-danger" role="alert">
                {shownProblem}
              </Text>
            ) : null}
            <PageGrid pages={photos.map(toGridItem)} onReorder={(ids) => void session.reorder(ids)} onRemove={(id) => void session.remove(id)} onAdd={() => setStep('camera')} />
            {blurryIndex >= 0 ? (
              <Box bg="warning-bg" radius="card" p={4} role="status" style={{ border: '1px solid var(--color-warning-border)' }}>
                <Stack gap={1}>
                  <Text size="sm" weight="semibold" style={{ color: 'var(--color-warning)' }}>
                    {`Page ${blurryIndex + 1} looks blurry`}
                  </Text>
                  <Text size="body-sm" style={{ color: 'var(--color-warning)' }}>
                    Some prices may be misread. Retake it, or keep it and check the prices when you review.
                  </Text>
                  <Box
                    as="button"
                    onClick={() => {
                      const p = photos[blurryIndex]
                      if (p) void session.remove(p.id)
                      setStep('camera')
                    }}
                    style={{ alignSelf: 'flex-start', cursor: 'pointer', background: 'none', border: 0, padding: 0, fontWeight: 600, color: 'var(--color-text)' }}
                  >
                    {`Retake page ${blurryIndex + 1}`}
                  </Box>
                </Stack>
              </Box>
            ) : null}
            {photos.some((p) => p.state === 'error') ? (
              <Row gap={2} align="center">
                <Text size="body-sm" tone="text-danger">
                  A page didn’t upload.
                </Text>
                <Button variant="ghost" size="sm" onClick={() => photos.filter((p) => p.state === 'error').forEach((p) => session.retryUpload(p.id))}>
                  Try again
                </Button>
              </Row>
            ) : null}
          </>
        )}
      </Stack>

      <Box style={{ position: 'fixed', left: 0, right: 0, bottom: 0, padding: 16, background: 'var(--color-panel-bg)', borderTop: '1px solid var(--color-border)' }}>
        <Stack gap={2}>
          {step === 'intro' ? (
            <>
              <Button variant="primary" size="lg" fullWidth leftIcon={<Camera size={18} />} onClick={() => setStep('camera')}>
                Open camera
              </Button>
              <Button variant="secondary" size="lg" fullWidth leftIcon={<ImageIcon size={18} />} onClick={() => pickRef.current?.click()}>
                Choose from your photos
              </Button>
              <Button variant="ghost" fullWidth onClick={onManual}>
                Enter manually instead
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                leftIcon={<Sparkles size={18} />}
                loading={readBusy}
                disabled={photos.length === 0 || session.uploading || session.failed}
                onClick={onRead}
              >
                {session.uploading ? 'Uploading…' : `Read ${photos.length} ${photos.length === 1 ? 'page' : 'pages'}`}
              </Button>
              <Button variant="secondary" size="lg" fullWidth disabled={session.uploading} onClick={onSaveLater}>
                Save and finish later
              </Button>
            </>
          )}
        </Stack>
      </Box>
      {hiddenPicker}
    </Box>
  )
}
