import { useState } from 'react'
import { Stack, Text } from '@servd/ui'
import { Camera } from '@icons'

interface SourcePhotoTileProps {
  /** The uploaded menu photo's public URL (an AI-Snap `sourceImageRefs` entry). */
  src: string
  /** 1-based page number shown under the tile. */
  page: number
  /** Fixed tile width on phone (the strip scrolls); omit for the fluid desktop column. */
  width?: number
}

/**
 * One scanned page in the review screen's "Photos" column: the actual uploaded photo (3:4, cropped to
 * fill), click to open it full-size in a new tab. Falls back to the neutral placeholder if the image
 * can't load (expired/blocked URL) so the column never shows a broken-image icon.
 */
export function SourcePhotoTile({ src, page, width }: Readonly<SourcePhotoTileProps>) {
  const [failed, setFailed] = useState(false)
  // A PDF source can't be shown as an <img>; render a labelled file tile instead (C-05).
  const pdf = /\.pdf(\?|#|$)/i.test(src)
  return (
    <Stack gap={1} style={width ? { width, flexShrink: 0 } : undefined}>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open page ${page} photo`}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          aspectRatio: '3 / 4',
          overflow: 'hidden',
          borderRadius: 10,
          background: 'var(--color-badge-bg)',
          border: '1px solid var(--color-border)',
          color: 'var(--color-text-muted)',
        }}
      >
        {failed || pdf ? (
          <Stack gap={1} align="center">
            <Camera size={20} />
            {pdf ? (
              <Text size="xs" weight="semibold">
                PDF
              </Text>
            ) : null}
          </Stack>
        ) : (
          <img
            src={src}
            alt={`Menu photo, page ${page}`}
            loading="lazy"
            onError={() => setFailed(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
      </a>
      <Text size="body-sm" tone="text-muted">
        Page {page}
      </Text>
    </Stack>
  )
}
