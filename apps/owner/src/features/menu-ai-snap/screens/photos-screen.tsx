import { useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Box, Button, Flex, Grid, Row, Spacer, Stack, Text, useToast } from '@servd/ui'
import { Camera, CheckCircle2, Upload, X, XCircle } from '@icons'
import { SnapStepper } from '../widgets/snap-stepper'
import { analysePhotos } from '../api/use-aisnap'

interface Photo {
  id: string
  file: File
  previewUrl: string
}

const TIPS = [
  'Lay the menu flat in good light, with no glare',
  'One page per photo, with every price in the shot',
  'Up to 10 photos or PDFs, 10 MB each (JPG, PNG, HEIC, PDF)',
  'We only read the menu. Anything else in the photo is ignored',
]

/**
 * @figma-screen Owner · Menu · AI Snap · Add photos
 * @figma-node   2300:18865
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2300-18865
 * @figma-verified 2026-12-19
 * @route /owner/menu/ai-snap  and  /owner/menu/ai-snap/photos
 *
 * Step 1 of the AI Snap flow (full-bleed, outside the shell). Owner drops or chooses photos of their
 * paper menu; "Read photos" presigns + uploads each (FLAG-14) then creates a real AI Snap job and
 * moves to the processing step. The right card is the shoot-it-well guidance.
 */
export function AiSnapPhotosScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { toast } = useToast()
  const state = (location.state as { menuName?: string; groupId?: string } | null) ?? null
  const menuName = state?.menuName ?? 'Lunch menu'
  const groupId = state?.groupId

  // Back button (note-2 #18): prefer the real previous page; only fall back to the Create-a-menu step
  // when there's no in-app history to go back to (e.g. this screen was opened directly / deep-linked).
  // React Router sets location.key to 'default' for the first entry of a fresh history stack.
  const goBack = () => {
    if (location.key !== 'default') navigate(-1)
    else navigate(ROUTES.OWNER.MENU_ADD.absPath)
  }

  const [photos, setPhotos] = useState<Photo[]>([])
  const [busy, setBusy] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function addPhotos(files: FileList | null) {
    if (!files) return
    const next = Array.from(files).map((file) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
      file,
      previewUrl: URL.createObjectURL(file),
    }))
    setPhotos((prev) => [...prev, ...next])
  }

  function removePhoto(id: string) {
    setPhotos((prev) => prev.filter((p) => p.id !== id))
  }

  async function readPhotos() {
    if (photos.length === 0 || busy) return
    setBusy(true)
    try {
      const job = await analysePhotos(
        photos.map((p) => p.file),
        { menuGroupId: groupId, ...(state?.menuName ? { menuName: state.menuName } : {}) },
      )
      navigate(ROUTES.OWNER.MENU_AI_SNAP_PROCESSING.absPath, {
        state: { menuName, groupId, jobId: job.id, photoCount: photos.length },
      })
    } catch {
      toast('Could not read those photos. Check your connection and try again.', 'error')
      setBusy(false)
    }
  }

  return (
    <Box style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh', background: 'var(--color-panel-bg)' }}>
      {/* Top bar */}
      <Box
        as="header"
        style={{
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
          onClick={goBack}
          aria-label="Go back"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 32,
            height: 32,
            flexShrink: 0,
            borderRadius: 8,
            color: 'var(--color-text-muted)',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </Box>
        <Text size="sm" tone="text-muted" truncate style={{ minWidth: 0, flex: 1 }}>
          {menuName} · AI Snap
        </Text>
        <Button variant="secondary" size="sm" onClick={() => navigate(ROUTES.OWNER.MENU_ADD_MANUAL.absPath, { state: { menuName } })}>
          Enter manually instead
        </Button>
        <Button size="sm" leftIcon={<Upload size={16} />} loading={busy} disabled={photos.length === 0} onClick={() => void readPhotos()}>
          Read photos
        </Button>
      </Box>

      {/* Body */}
      <Box style={{ width: '100%', flex: 1, paddingInline: 'clamp(24px, 6vw, 96px)', paddingTop: 40, paddingBottom: 64 }}>
        <Box style={{ marginInline: 'auto', width: '100%', maxWidth: 980 }}>
          <SnapStepper current={0} />
          <Box style={{ height: 20 }} />
          <Stack gap={2}>
            <Text as="h1" size="heading" weight="medium">
              Add photos of your {menuName}
            </Text>
            <Text size="body-lg" tone="text-muted">
              Snap or upload every page. We read the dishes, prices, categories, sizes and add-ons, then you check
              them before anything goes live.
            </Text>
          </Stack>

          <Box style={{ height: 24 }} />

          <input
            ref={inputRef}
            type="file"
            accept="image/*,application/pdf"
            multiple
            hidden
            onChange={(e) => {
              addPhotos(e.target.files)
              e.target.value = ''
            }}
          />

          <Grid cols={{ base: 1, lg: 2 }} gap={6}>
            {/* Dropzone */}
            <Stack gap={4}>
              <Box
                as="button"
                onClick={() => {
                  if (!busy) inputRef.current?.click()
                }}
                radius="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  width: '100%',
                  minHeight: 260,
                  padding: 32,
                  border: '2px dashed var(--color-border-focus)',
                  background: 'var(--color-info-bg)',
                  cursor: busy ? 'default' : 'pointer',
                }}
              >
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    background: 'var(--color-panel-bg)',
                    color: 'var(--color-brand)',
                    marginBottom: 6,
                  }}
                >
                  <Camera size={26} />
                </span>
                <Text size="lg" weight="semibold">
                  {photos.length ? `${photos.length} photo${photos.length === 1 ? '' : 's'} added` : 'Drop photos of your menu here'}
                </Text>
                <Text size="body-sm" tone="text-muted">
                  or choose files from your computer
                </Text>
                <Box style={{ height: 10 }} />
                <Flex wrap gap={3} align="center" justify="center">
                  <Button size="sm" leftIcon={<Upload size={16} />} onClick={(e) => { e.stopPropagation(); inputRef.current?.click() }}>
                    Choose files
                  </Button>
                  <Button variant="secondary" size="sm" leftIcon={<Camera size={16} />} onClick={(e) => { e.stopPropagation(); toast('Open this page on your phone to snap your menu with the camera.', 'info') }}>
                    Snap with your phone
                  </Button>
                </Flex>
              </Box>

              {/* Thumbnails of added photos */}
              {photos.length ? (
                <Grid cols={4} gap={3}>
                  {photos.map((photo) => (
                    <Box
                      key={photo.id}
                      style={{
                        position: 'relative',
                        aspectRatio: '3 / 4',
                        borderRadius: 10,
                        overflow: 'hidden',
                        border: '1px solid var(--color-border)',
                      }}
                    >
                      <img src={photo.previewUrl} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                      <Box
                        as="button"
                        aria-label="Remove photo"
                        onClick={() => removePhoto(photo.id)}
                        style={{
                          position: 'absolute',
                          top: 6,
                          right: 6,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 22,
                          height: 22,
                          borderRadius: 999,
                          background: 'rgba(0,0,0,0.6)',
                          color: '#fff',
                          cursor: 'pointer',
                        }}
                      >
                        <X size={13} />
                      </Box>
                    </Box>
                  ))}
                </Grid>
              ) : null}

              <Text size="body-sm" tone="text-muted">
                Your photos are only used to build this menu. Guests never see them.
              </Text>
            </Stack>

            {/* For best results */}
            <Box border="border" radius="card" bg="page" p={5}>
              <Stack gap={4}>
                <Text size="base" weight="semibold">
                  For the best results
                </Text>
                <Row gap={3}>
                  <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
                    <Box style={{ aspectRatio: '3 / 2', borderRadius: 10, background: 'var(--color-brand-muted)' }} />
                    <Row gap={2} align="center">
                      <Box color="text" style={{ display: 'flex', color: 'var(--color-positive)' }}>
                        <CheckCircle2 size={16} />
                      </Box>
                      <Text size="body-sm">Flat and bright</Text>
                    </Row>
                  </Stack>
                  <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
                    <Box style={{ aspectRatio: '3 / 2', borderRadius: 10, background: 'var(--color-badge-bg)' }} />
                    <Row gap={2} align="center">
                      <Box style={{ display: 'flex', color: 'var(--color-negative)' }}>
                        <XCircle size={16} />
                      </Box>
                      <Text size="body-sm" tone="text-muted">Blurry or cut off</Text>
                    </Row>
                  </Stack>
                </Row>
                <Stack gap={3}>
                  {TIPS.map((tip) => (
                    <Row key={tip} gap={2} align="start">
                      <Box style={{ display: 'flex', flexShrink: 0, marginTop: 1, color: 'var(--color-text-muted)' }}>
                        <CheckCircle2 size={15} />
                      </Box>
                      <Text size="body-sm" tone="text-muted">
                        {tip}
                      </Text>
                    </Row>
                  ))}
                </Stack>
              </Stack>
            </Box>
          </Grid>

          <Spacer />
        </Box>
      </Box>
    </Box>
  )
}
