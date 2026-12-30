/**
 * A cheap client-side sharpness check for the "Looks blurry" warning: the variance of the Laplacian over a
 * downscaled greyscale copy. A sharp page of text has many strong edges (high variance); a blurry one doesn't.
 * Advisory only — it never blocks a photo. Returns `null` when the image can't be decoded (e.g. HEIC in a browser
 * without support), in which case no warning is shown.
 */
export const BLUR_THRESHOLD = 60

export function laplacianVariance(gray: ArrayLike<number>, w: number, h: number): number {
  let sum = 0
  let sumSq = 0
  let n = 0
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x
      const v = 4 * (gray[i] ?? 0) - (gray[i - 1] ?? 0) - (gray[i + 1] ?? 0) - (gray[i - w] ?? 0) - (gray[i + w] ?? 0)
      sum += v
      sumSq += v * v
      n++
    }
  }
  if (n === 0) return 0
  const mean = sum / n
  return sumSq / n - mean * mean
}

export async function isBlurry(file: File): Promise<boolean | null> {
  if (!file.type.startsWith('image/')) return null
  try {
    const bmp = await createImageBitmap(file)
    const scale = Math.min(1, 480 / Math.max(bmp.width, bmp.height))
    const w = Math.max(8, Math.round(bmp.width * scale))
    const h = Math.max(8, Math.round(bmp.height * scale))
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return null
    ctx.drawImage(bmp, 0, 0, w, h)
    const { data } = ctx.getImageData(0, 0, w, h)
    const gray = new Float32Array(w * h)
    for (let i = 0; i < gray.length; i++) gray[i] = 0.299 * (data[i * 4] ?? 0) + 0.587 * (data[i * 4 + 1] ?? 0) + 0.114 * (data[i * 4 + 2] ?? 0)
    return laplacianVariance(gray, w, h) < BLUR_THRESHOLD
  } catch {
    return null
  }
}
