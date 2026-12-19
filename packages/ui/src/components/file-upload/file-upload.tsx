import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { Upload, Camera, X } from '@icons'

export interface UploadedPreview {
  /** Stable id for the preview + remove. */
  id: string
  /** Image URL (object URL or remote) to show as a thumbnail. */
  url: string
  /** Optional caption (filename, status). */
  caption?: ReactNode
}

export interface FileUploadProps {
  /** Called with the files the user selected (via drop, picker, or camera). */
  onFiles: (files: File[]) => void
  /** Accept filter, e.g. `'image/*'`. Default `'image/*'`. */
  accept?: string
  /** Allow selecting multiple files. Default false. */
  multiple?: boolean
  /**
   * `capture` mode — the picker opens the camera (`<input capture>`), for the ai-snap menu-photo flow.
   * A variant of this component, not a separate one. Default off (ordinary file/drop picker).
   */
  capture?: boolean
  /** Current previews (consumer-owned — FileUpload does not store files). */
  previews?: UploadedPreview[]
  /** Remove a preview by id. */
  onRemove?: (id: string) => void
  /** Prompt text in the drop zone. */
  label?: string
  /** Sub-text under the prompt. */
  hint?: string
  disabled?: boolean
  className?: string
}

/**
 * FileUpload — a drag-drop image zone with a picker, previews, and remove. Built from the `PhotoPicker`
 * in `owner-menu-add-manual-screen.tsx:269`. The `capture` variant opens the camera for the ai-snap
 * menu-photo flow (`owner-menu-ai-snap-screen.tsx`) — the same component, not a second one.
 *
 * Controlled: the consumer owns the file list / previews and the upload itself (the presigned-URL flow
 * is app/data work). FileUpload emits `onFiles(File[])` on drop/pick/capture and renders whatever
 * `previews` the consumer passes back, with a remove affordance.
 */
export function FileUpload({
  onFiles,
  accept = 'image/*',
  multiple = false,
  capture = false,
  previews = [],
  onRemove,
  label = capture ? 'Take a photo' : 'Drag an image here, or click to upload',
  hint,
  disabled = false,
  className,
}: Readonly<FileUploadProps>) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)

  const emit = (list: FileList | null) => {
    if (!list || list.length === 0) return
    onFiles(Array.from(list))
  }

  return (
    <div className={cn('flex flex-col gap-[12px]', className)}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          if (disabled) return
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          if (disabled) return
          e.preventDefault()
          setDragOver(false)
          emit(e.dataTransfer.files)
        }}
        className={cn(
          'flex flex-col items-center justify-center gap-[8px] rounded-[12px] border-2 border-dashed px-[24px] py-[32px] text-center transition-colors',
          'focus-visible:outline-none focus-visible:border-brand',
          'disabled:cursor-not-allowed disabled:opacity-50',
          dragOver ? 'border-brand bg-brand-muted' : 'border-border bg-page hover:border-brand',
        )}
      >
        <span className="text-text-muted">
          {capture ? <Camera size={24} aria-hidden="true" /> : <Upload size={24} aria-hidden="true" />}
        </span>
        <span className="text-sm font-medium text-text">{label}</span>
        {hint && <span className="text-sm text-text-muted">{hint}</span>}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        // `capture` opens the camera on supported devices; the attribute is only meaningful with it on.
        {...(capture ? { capture: 'environment' as const } : {})}
        className="hidden"
        onChange={(e) => {
          emit(e.target.files)
          // Allow re-selecting the same file.
          e.target.value = ''
        }}
      />

      {previews.length > 0 && (
        <ul className="flex flex-wrap gap-[12px]">
          {previews.map((p) => (
            <li key={p.id} className="relative">
              <img src={p.url} alt="" className="size-[88px] rounded-[10px] border border-border object-cover" />
              {onRemove && (
                <button
                  type="button"
                  aria-label="Remove image"
                  onClick={() => onRemove(p.id)}
                  className="absolute -right-[6px] -top-[6px] flex size-[22px] items-center justify-center rounded-full border border-border bg-panel text-text-muted shadow-sm transition-colors hover:text-text-danger"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
              {p.caption && <p className="mt-[4px] max-w-[88px] truncate text-[11px] text-text-muted">{p.caption}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
