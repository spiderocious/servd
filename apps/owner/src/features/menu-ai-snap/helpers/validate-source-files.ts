/** Limits for AI-Snap menu sources (match the tips card + the backend `aisnap` upload kind). */
export const MAX_FILES = 10
export const MAX_BYTES = 10 * 1024 * 1024

const ALLOWED = /^(image\/(jpe?g|png|webp|heic|heif)|application\/pdf)$/i
const ALLOWED_EXT = /\.(jpe?g|png|webp|heic|heif|pdf)$/i

export interface RejectedFile {
  name: string
  reason: string
}

export const isPdf = (f: Pick<File, 'type' | 'name'>) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name)

export const sizeLabel = (bytes: number) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`

/** Splits picked files into those that can be added and those that can't (with a plain-words reason each).
 * `room` is how many more files fit under the 10-file cap. */
export function validateSourceFiles(files: ReadonlyArray<File>, room: number): { accepted: File[]; rejected: RejectedFile[] } {
  const accepted: File[] = []
  const rejected: RejectedFile[] = []
  for (const f of files) {
    if (!ALLOWED.test(f.type) && !ALLOWED_EXT.test(f.name)) {
      rejected.push({ name: f.name, reason: `${f.name} isn’t a photo or PDF. Save it as a PDF and add it again.` })
    } else if (f.size > MAX_BYTES) {
      rejected.push({ name: f.name, reason: `${f.name} is ${sizeLabel(f.size)}. The limit is 10 MB, so try a smaller photo.` })
    } else if (accepted.length >= room) {
      rejected.push({ name: f.name, reason: `${f.name} wasn’t added — you can add up to ${MAX_FILES} files.` })
    } else {
      accepted.push(f)
    }
  }
  return { accepted, rejected }
}
