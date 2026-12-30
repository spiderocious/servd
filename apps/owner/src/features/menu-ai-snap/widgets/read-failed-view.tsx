import { Box, Button, Divider, Row, Stack, Text } from '@servd/ui'
import { Camera, RefreshCw, X, XCircle } from '@icons'
import { Fragment } from 'react'
import type { AiSnapPage } from '../types/aisnap'

export type ReadFailureKind = 'no-dishes' | 'interrupted'

export interface ReadFailedViewProps {
  kind: ReadFailureKind
  menuName: string
  /** The pages with the reader's per-page outcome (for the per-page list on "no dishes"). */
  pages: ReadonlyArray<AiSnapPage>
  onClose: () => void
  onEnterManually: () => void
  /** "Retake photos" — back to the photos step. */
  onRetry: () => void
  /** "Try again" (interrupted) — re-read the SAME saved pages, no re-upload. */
  onTryAgain: () => void
  /** True while the retry is being sent. */
  retrying?: boolean
  /** "Save and finish later" (interrupted only). */
  onFinishLater: () => void
}

const isPdf = (u: string) => /\.pdf(\?|#|$)/i.test(u)

/** What to tell the owner about one page, from the reader's per-page outcome. */
function pageHint(outcome: AiSnapPage['outcome']): string {
  switch (outcome) {
    case 'unreadable':
      return 'We couldn’t read this page. It may be too dark or blurry.'
    case 'not_menu':
      return 'This doesn’t look like a menu page.'
    case 'ok':
      return 'Read fine.'
    default:
      return 'We couldn’t find dishes and prices on this page. Check it’s flat, bright and in focus.'
  }
}

/**
 * The two AI-Snap read failures (Figma 6060:30770 "We couldn't find any dishes" / 6060:30808 "Reading stopped
 * halfway"). The page list shows the reader's real per-page outcome (unreadable / not a menu / no dishes found).
 * "Try again" re-reads the saved pages with no re-upload; "Retake photos" starts a fresh set.
 */
export function ReadFailedView({ kind, menuName, pages, onClose, onEnterManually, onRetry, onTryAgain, retrying = false, onFinishLater }: Readonly<ReadFailedViewProps>) {
  const noDishes = kind === 'no-dishes'
  return (
    <Box style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh', background: 'var(--color-panel-bg)' }}>
      <Row gap={3} style={{ paddingInline: 24, paddingBlock: 12, borderBottom: '1px solid var(--color-border)' }}>
        <Box as="button" onClick={onClose} aria-label="Close" style={{ display: 'flex', width: 32, height: 32, alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
          <X size={20} />
        </Box>
        <Text size="sm" tone="text-muted" style={{ flex: 1 }}>
          {menuName} · AI Snap
        </Text>
        <Button variant="secondary" size="sm" onClick={onEnterManually}>
          Enter manually instead
        </Button>
      </Row>

      <Stack gap={5} align="center" style={{ width: '100%', maxWidth: 520, marginInline: 'auto', paddingInline: 24, paddingTop: 'min(96px, 10vh)' }}>
        <span
          style={{
            display: 'flex',
            width: 56,
            height: 56,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 999,
            background: noDishes ? 'var(--color-negative-bg)' : 'var(--color-warning-bg)',
            color: noDishes ? 'var(--color-negative)' : 'var(--color-warning)',
          }}
        >
          {noDishes ? <XCircle size={26} /> : <RefreshCw size={24} />}
        </span>
        <Stack gap={2} align="center">
          <Text as="h1" size="heading" weight="medium" align="center">
            {noDishes ? 'We couldn’t find any dishes' : 'Reading stopped halfway'}
          </Text>
          <Text tone="text-muted" align="center" style={{ fontSize: 14, lineHeight: '20px' }}>
            {noDishes
              ? `Nothing was added to your ${menuName}. Retake the pages below, or add the dishes yourself.`
              : 'We lost the connection while reading your menu, so nothing was added. Try again with the same photos.'}
          </Text>
        </Stack>

        {noDishes && pages.length > 0 ? (
          <Box border="border" radius="card" style={{ width: '100%', overflow: 'hidden' }}>
            {pages.map((pg, i) => (
              <Fragment key={pg.ref}>
                {i > 0 ? <Divider /> : null}
                <Row gap={3} style={{ padding: 12 }}>
                  <span style={{ display: 'flex', width: 44, height: 56, flexShrink: 0, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: 6, background: 'var(--color-badge-bg)', color: 'var(--color-text-muted)' }}>
                    {isPdf(pg.ref) ? <Camera size={18} /> : <img src={pg.ref} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                  </span>
                  <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
                    <Text size="sm" weight="semibold">{`Page ${i + 1}`}</Text>
                    <Text size="body-sm" tone="text-muted">
                      {pageHint(pg.outcome)}
                    </Text>
                  </Stack>
                  <Button variant="ghost" size="sm" style={{ color: 'var(--color-brand)' }} onClick={onRetry}>
                    Retake
                  </Button>
                </Row>
              </Fragment>
            ))}
          </Box>
        ) : null}

        <Row gap={3}>
          {noDishes ? (
            <Button variant="secondary" size="lg" onClick={onEnterManually}>
              Enter manually instead
            </Button>
          ) : (
            <Button variant="secondary" size="lg" onClick={onFinishLater}>
              Save and finish later
            </Button>
          )}
          <Button variant="primary" size="lg" loading={retrying} leftIcon={noDishes ? <Camera size={16} /> : <RefreshCw size={16} />} onClick={noDishes ? onRetry : onTryAgain}>
            {noDishes ? 'Retake photos' : 'Try again'}
          </Button>
        </Row>
      </Stack>
    </Box>
  )
}
