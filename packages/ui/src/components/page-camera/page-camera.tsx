import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@servd/core'
import { Camera, Check, X } from '@icons'
import { analyseFrame, hintFor, type FrameSample } from './page-detect'

export interface PageCameraProps {
  /** Heading over the viewfinder, e.g. "Page 3 · Lunch menu". */
  title: string
  /** A captured page, as a JPEG file. */
  onCapture: (file: File) => void
  /** "Done (2)" — finish taking pages. Hidden when `count` is 0. */
  onDone: () => void
  /** Close without finishing (the ✕). */
  onClose: () => void
  /** How many pages have been taken so far (the thumbnail badge + the Done label). */
  count: number
  /** The latest page's preview image, shown as the thumbnail. */
  lastPreview?: string | null
  /** The camera can't be used (no permission, no device, insecure page). The host shows a file-picker instead. */
  onUnavailable: (reason: 'denied' | 'unsupported') => void
}

const SAMPLE_W = 48
const SAMPLE_H = 64

/**
 * PageCamera — the in-app menu-page camera (Figma Snap phone "camera" frame): a full-screen viewfinder on the back
 * camera with a dashed page guide, an advisory "Whole page in view. Hold still" hint (brightness + detail + stillness,
 * all on-device), a flash toggle where the device supports a torch, a shutter, a thumbnail of the last page with a
 * count badge, and "Done (N)". If the camera can't be opened, `onUnavailable` fires so the host can fall back to the
 * system file picker. The stream is stopped on unmount.
 */
export function PageCamera({ title, onCapture, onDone, onClose, count, lastPreview, onUnavailable }: Readonly<PageCameraProps>) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sampleRef = useRef<HTMLCanvasElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const prevRef = useRef<FrameSample | null>(null)
  const readyRun = useRef(0)
  const [hint, setHint] = useState({ text: 'Starting the camera…', ready: false })
  const [torchOk, setTorchOk] = useState(false)
  const [torchOn, setTorchOn] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function start() {
      if (!navigator.mediaDevices?.getUserMedia) {
        onUnavailable('unsupported')
        return
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1440 } },
          audio: false,
        })
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop())
          return
        }
        streamRef.current = stream
        const track = stream.getVideoTracks()[0]
        const caps = (track?.getCapabilities?.() ?? {}) as MediaTrackCapabilities & { torch?: boolean }
        setTorchOk(Boolean(caps.torch))
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play().catch(() => undefined)
        }
        setStarted(true)
      } catch (e) {
        onUnavailable(e instanceof DOMException && (e.name === 'NotAllowedError' || e.name === 'SecurityError') ? 'denied' : 'unsupported')
      }
    }
    void start()
    return () => {
      cancelled = true
      streamRef.current?.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
  }, [])

  // ~4 samples a second over the guide area: brightness / detail / stillness → the hint.
  useEffect(() => {
    if (!started) return
    const id = window.setInterval(() => {
      const v = videoRef.current
      if (!v || v.videoWidth === 0) return
      const canvas = (sampleRef.current ??= document.createElement('canvas'))
      canvas.width = SAMPLE_W
      canvas.height = SAMPLE_H
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      // The guide is the centre ~80% × 70% of the frame.
      const sw = v.videoWidth * 0.8
      const sh = v.videoHeight * 0.7
      ctx.drawImage(v, (v.videoWidth - sw) / 2, (v.videoHeight - sh) / 2, sw, sh, 0, 0, SAMPLE_W, SAMPLE_H)
      const rgba = ctx.getImageData(0, 0, SAMPLE_W, SAMPLE_H).data
      const grey = new Uint8ClampedArray(SAMPLE_W * SAMPLE_H)
      for (let i = 0; i < grey.length; i++) grey[i] = (rgba[i * 4]! * 0.299 + rgba[i * 4 + 1]! * 0.587 + rgba[i * 4 + 2]! * 0.114) | 0
      const cur: FrameSample = { data: grey, width: SAMPLE_W, height: SAMPLE_H }
      const h = hintFor(analyseFrame(cur, prevRef.current))
      prevRef.current = cur
      // Require a few steady samples in a row so the hint doesn't flicker.
      readyRun.current = h.ready ? readyRun.current + 1 : 0
      setHint(h.ready && readyRun.current < 3 ? { text: 'Hold still…', ready: false } : h)
    }, 250)
    return () => window.clearInterval(id)
  }, [started])

  const toggleTorch = useCallback(async () => {
    const track = streamRef.current?.getVideoTracks()[0]
    if (!track) return
    const next = !torchOn
    try {
      await track.applyConstraints({ advanced: [{ torch: next } as MediaTrackConstraintSet] })
      setTorchOn(next)
    } catch {
      setTorchOk(false) // the device said no — hide the control
    }
  }, [torchOn])

  const shoot = useCallback(() => {
    const v = videoRef.current
    if (!v || v.videoWidth === 0) return
    const canvas = document.createElement('canvas')
    canvas.width = v.videoWidth
    canvas.height = v.videoHeight
    canvas.getContext('2d')?.drawImage(v, 0, 0)
    canvas.toBlob(
      (blob) => {
        if (!blob) return
        onCapture(new File([blob], `page-${Date.now()}.jpg`, { type: 'image/jpeg' }))
      },
      'image/jpeg',
      0.9,
    )
  }, [onCapture])

  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-black text-white" role="dialog" aria-label="Camera">
      <div className="flex items-center gap-[12px] px-[16px] pt-[16px] pb-[8px]">
        <button type="button" aria-label="Close camera" onClick={onClose} className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-white/15">
          <X size={20} />
        </button>
        <p className="m-0 min-w-0 flex-1 truncate text-center text-[15px] font-medium">{title}</p>
        {torchOk ? (
          <button
            type="button"
            aria-pressed={torchOn}
            onClick={() => void toggleTorch()}
            className={cn('rounded-pill px-[12px] py-[6px] text-[13px] font-medium', torchOn ? 'bg-white text-black' : 'bg-white/15')}
          >
            {torchOn ? 'Flash on' : 'Flash off'}
          </button>
        ) : (
          <span className="w-[36px]" />
        )}
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <video ref={videoRef} playsInline muted autoPlay className="absolute inset-0 h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-x-[10%] inset-y-[15%] rounded-[16px] border-2 border-dashed border-white/80" aria-hidden="true" />
        <p
          role="status"
          aria-live="polite"
          className={cn(
            'absolute bottom-[8%] left-1/2 m-0 -translate-x-1/2 rounded-pill px-[14px] py-[8px] text-[14px] font-medium whitespace-nowrap',
            hint.ready ? 'bg-positive text-text-on-dark' : 'bg-black/60',
          )}
        >
          {hint.ready ? <Check size={14} className="mr-[6px] inline" /> : null}
          {hint.text}
        </p>
      </div>

      <div className="flex items-center justify-between px-[28px] pt-[16px] pb-[28px]">
        <div className="relative h-[52px] w-[52px]">
          {lastPreview ? (
            <>
              <img src={lastPreview} alt="" className="h-full w-full rounded-[10px] border border-white/60 object-cover" />
              <span className="absolute -top-[6px] -right-[6px] flex h-[20px] min-w-[20px] items-center justify-center rounded-full bg-brand px-[5px] text-[12px] font-semibold">{count}</span>
            </>
          ) : null}
        </div>
        <button
          type="button"
          aria-label="Take photo"
          onClick={shoot}
          disabled={!started}
          className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-[4px] border-white bg-white/20 disabled:opacity-50"
        >
          <span className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-white text-black">
            <Camera size={24} />
          </span>
        </button>
        {count > 0 ? (
          <button type="button" onClick={onDone} className="rounded-pill bg-white px-[16px] py-[10px] text-[15px] font-semibold text-black">
            {`Done (${count})`}
          </button>
        ) : (
          <span className="w-[72px]" />
        )}
      </div>
    </div>
  )
}
