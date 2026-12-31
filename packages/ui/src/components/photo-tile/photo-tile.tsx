import { useEffect, useRef, useState } from 'react'
import { cn } from '@servd/core'
import { Camera, X } from '../../icons'
import { ImageCropper } from '../image-cropper'
import { Spinner } from '../spinner'

export interface PhotoTileProps {
  /** The saved photo URL (what the backend stores). `null`/absent ⇒ the empty "Add photo" state. */
  value?: string | null
  /**
   * Receives the cropped square `File` once the user saves in the cropper. The PARENT owns the upload
   * (presign → PUT → persist) and its error handling: this must NOT throw — surface failures through
   * `error`. The tile shows the new picture immediately and keeps it until `value` catches up.
   */
  onFile: (file: File) => void | Promise<void>
  /** Clears the photo. Omit to hide the remove button. */
  onRemove?: () => void
  /** The parent's upload is in flight — shows a spinner over the picture and blocks interaction. */
  uploading?: boolean
  /** Inline upload failure text, shown under the tile. */
  error?: string | null
  /** Edge length in px of the square tile. Default 132. */
  size?: number
  /** Empty-state label. Default "Add photo". */
  label?: string
  /** Cropper dialog heading. Default "Adjust your photo". */
  cropperTitle?: string
  /** Cropper save-button label. Default "Save photo". */
  cropperSaveLabel?: string
  /** Exported square edge in px. Default 800 (menu-grade; well under the 8 MB upload cap). */
  outputSize?: number
  /** Accessible name of the dish/thing, used for the image alt + button label. */
  alt?: string
  disabled?: boolean
  className?: string
}

/**
 * PhotoTile — a square photo slot: tap to pick → crop → hand the cropped file to the parent. Used for a
 * dish photo (manual menu editor, item editor). It is the SEPARATE composable for "one image that is
 * uploaded elsewhere", rather than overloading `FileUpload` (multi-file drop zone) or `ImageCropper`
 * (the bare modal) with a tile mode.
 */
export function PhotoTile({
  value,
  onFile,
  onRemove,
  uploading = false,
  error,
  size = 132,
  label = 'Add photo',
  cropperTitle = 'Adjust your photo',
  cropperSaveLabel = 'Save photo',
  outputSize = 800,
  alt = 'Photo',
  disabled = false,
  className,
}: Readonly<PhotoTileProps>) {
  const [open, setOpen] = useState(false)
  // Instant preview of the cropped file while it uploads / until `value` reflects it.
  const [localUrl, setLocalUrl] = useState<string | null>(null)
  const lastLocal = useRef<string | null>(null)

  useEffect(() => {
    return () => {
      if (lastLocal.current) URL.revokeObjectURL(lastLocal.current)
    }
  }, [])

  // Once the saved value arrives (or is cleared), drop the temporary preview.
  useEffect(() => {
    if (!uploading) {
      if (lastLocal.current) URL.revokeObjectURL(lastLocal.current)
      lastLocal.current = null
      setLocalUrl(null)
    }
  }, [value, uploading])

  async function handleCropped(file: File) {
    const url = URL.createObjectURL(file)
    if (lastLocal.current) URL.revokeObjectURL(lastLocal.current)
    lastLocal.current = url
    setLocalUrl(url)
    try {
      await onFile(file)
    } finally {
      setOpen(false)
    }
  }

  const shown = localUrl ?? value ?? null
  const blocked = disabled || uploading

  return (
    <div className={cn('flex shrink-0 flex-col gap-2', className)} style={{ width: size }}>
      <div className="relative" style={{ width: size, height: size }}>
        <button
          type="button"
          disabled={blocked}
          onClick={() => setOpen(true)}
          aria-label={shown ? `Replace photo of ${alt}` : `Add photo of ${alt}`}
          className={cn(
            'flex h-full w-full cursor-pointer flex-col items-center justify-center gap-1.5 overflow-hidden rounded-card bg-page text-text-muted transition-colors',
            shown ? 'border border-border' : 'border border-dashed border-border hover:border-brand hover:text-brand',
            blocked && 'cursor-not-allowed opacity-70',
          )}
        >
          {shown ? (
            <img src={shown} alt={alt} className="h-full w-full object-cover" />
          ) : (
            <>
              <Camera size={24} />
              <span className="text-sm">{label}</span>
            </>
          )}
        </button>

        {uploading ? (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-card bg-panel/60">
            <Spinner size="md" />
          </span>
        ) : null}

        {shown && onRemove && !blocked ? (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove photo of ${alt}`}
            className="absolute -right-1.5 -top-1.5 flex size-[22px] cursor-pointer items-center justify-center rounded-full border border-border bg-panel text-text-muted shadow-sm transition-colors hover:text-text-danger"
          >
            <X size={12} />
          </button>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="text-sm text-text-danger">
          {error}
        </p>
      ) : null}

      <ImageCropper
        open={open}
        onClose={() => setOpen(false)}
        onCropped={handleCropped}
        busy={uploading}
        title={cropperTitle}
        saveLabel={cropperSaveLabel}
        outputSize={outputSize}
        fileName="photo"
      />
    </div>
  )
}
