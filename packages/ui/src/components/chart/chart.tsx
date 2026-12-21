import { useId, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '@servd/core'

export interface ChartPoint {
  /** Category / x label (e.g. a weekday, a month, a payment method). */
  label: string
  /** The value. */
  value: number
}

export interface BarChartProps {
  type: 'bar'
  data: ChartPoint[]
  /** Index of the highlighted bar (brand color), e.g. the latest/selected. */
  highlightIndex?: number
  /** Format a value for the axis + tooltip. Default `String`. */
  formatValue?: (v: number) => string
  /** Chart height in px. Default 220. */
  height?: number
  /**
   * Show a left value axis + horizontal gridlines (Figma dashboard/reports weekly chart). Pass a tick
   * count (default 5 when `true`). Reserves room on the left for the axis labels.
   */
  yAxis?: boolean | number
  /**
   * Keep a tooltip pinned over the highlighted bar even when nothing is hovered (the Figma dashboard
   * "Today · ₦57,545.50" pill). No-op without a `highlightIndex`.
   */
  highlightTooltip?: boolean
  className?: string
  label?: string
}

export interface LineChartProps {
  type: 'line' | 'area'
  data: ChartPoint[]
  highlightIndex?: number
  formatValue?: (v: number) => string
  height?: number
  /** Show a left value axis + horizontal gridlines. Pass a tick count (default 5 when `true`). */
  yAxis?: boolean | number
  className?: string
  label?: string
}

export interface DonutSegment {
  label: string
  value: number
  /** Token color class for the segment, e.g. `text-brand`. Cycles a default palette if omitted. */
  colorClassName?: string
}

export interface DonutChartProps {
  type: 'donut'
  data: DonutSegment[]
  /** Center label (e.g. the total). */
  centerLabel?: string
  centerSub?: string
  formatValue?: (v: number) => string
  /** Diameter in px. Default 200. */
  size?: number
  className?: string
  label?: string
}

export type ChartProps = BarChartProps | LineChartProps | DonutChartProps

const DONUT_PALETTE = ['text-brand', 'text-positive', 'text-warning', 'text-info', 'text-negative']

/**
 * Chart — one dependency-free SVG chart covering the three shapes the app needs (RFC #6 #5): `bar`
 * (owner dashboard gross sales), `line`/`area` (kitchen orders-by-hour; `gross-sales-chart.tsx` is the
 * hand-rolled reference), and `donut` (finance "how guests paid"). Axis labels, a hover tooltip, and a
 * highlighted point/bar. No chart library — plain SVG against design tokens, so it themes and ships
 * zero-dep.
 */
export function Chart(props: Readonly<ChartProps>) {
  switch (props.type) {
    case 'bar':
      return <BarOrLine {...props} />
    case 'line':
    case 'area':
      return <BarOrLine {...props} />
    case 'donut':
      return <Donut {...props} />
    default: {
      const _never: never = props
      return _never
    }
  }
}

const PAD = { top: 10, right: 8, bottom: 24, left: 8 }

/** Round a raw max up to a "nice" axis maximum (1/2/2.5/5 × 10ⁿ). */
function niceMax(raw: number): number {
  if (raw <= 0) return 1
  const pow = Math.pow(10, Math.floor(Math.log10(raw)))
  const f = raw / pow
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10
  return nice * pow
}

/** Bar, line, and area share the same axis/scale/tooltip frame. */
function BarOrLine(props: Readonly<BarChartProps | LineChartProps>) {
  const { type, data, highlightIndex, formatValue = String, height = 220, yAxis, className, label } = props
  const highlightTooltip = type === 'bar' ? props.highlightTooltip : false
  const [hover, setHover] = useState<number | null>(null)
  const clipId = useId()

  const showAxis = yAxis !== undefined && yAxis !== false
  const ticks = typeof yAxis === 'number' ? Math.max(2, yAxis) : 5

  // The SVG fills its container's width. We drive the viewBox width off the measured container width
  // (not a fixed 600) so the coordinate space maps 1:1 to pixels: the plot fills the available width
  // and axis/label text stays crisp — a fixed viewBox + the default `xMidYMid meet` would otherwise
  // scale the drawing to its own aspect ratio and center it, leaving blank gutters on wide screens.
  const wrapRef = useRef<HTMLDivElement>(null)
  const [measuredW, setMeasuredW] = useState(600)
  useLayoutEffect(() => {
    const el = wrapRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width
      if (w && w > 0) setMeasuredW(w)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const W = measuredW
  const H = height
  // When the y-axis is shown, reserve room on the left for its labels (e.g. "₦120k").
  const padLeft = showAxis ? 48 : PAD.left
  const innerW = W - padLeft - PAD.right
  const innerH = H - PAD.top - PAD.bottom
  const rawMax = Math.max(1, ...data.map((d) => d.value))
  const max = showAxis ? niceMax(rawMax) : rawMax
  const n = data.length || 1
  const x = (i: number) => padLeft + (innerW / n) * (i + 0.5)
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH

  // Tick values top→bottom (max … 0), evenly spaced.
  const tickValues = showAxis
    ? Array.from({ length: ticks }, (_, i) => max - (max / (ticks - 1)) * i)
    : []

  const linePath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(d.value)}`).join(' ')
  const areaPath =
    data.length > 0
      ? `${linePath} L ${x(n - 1)} ${PAD.top + innerH} L ${x(0)} ${PAD.top + innerH} Z`
      : ''

  return (
    <div ref={wrapRef} className={cn('relative w-full', className)}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label={label} className="overflow-visible">
        <defs>
          <clipPath id={clipId}>
            <rect x={padLeft} y={PAD.top} width={innerW} height={innerH} />
          </clipPath>
        </defs>

        {/* Y-axis gridlines + value labels (opt-in). */}
        {showAxis &&
          tickValues.map((tv) => {
            const gy = y(tv)
            return (
              <g key={`grid-${tv}`}>
                <line x1={padLeft} y1={gy} x2={W - PAD.right} y2={gy} className="stroke-border" strokeWidth={1} />
                <text x={padLeft - 8} y={gy + 4} textAnchor="end" className="fill-text-muted text-[11px]">
                  {formatValue(tv)}
                </text>
              </g>
            )
          })}

        {/* Baseline */}
        <line x1={padLeft} y1={PAD.top + innerH} x2={W - PAD.right} y2={PAD.top + innerH} className="stroke-border" strokeWidth={1} />

        {type === 'bar'
          ? data.map((d, i) => {
              const bw = (innerW / n) * 0.6
              const bx = x(i) - bw / 2
              const by = y(d.value)
              const highlighted = i === highlightIndex || i === hover
              return (
                <rect
                  key={d.label}
                  x={bx}
                  y={by}
                  width={bw}
                  height={PAD.top + innerH - by}
                  rx={4}
                  className={cn('transition-colors', highlighted ? 'fill-brand' : 'fill-chart-bar')}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                />
              )
            })
          : (
            <g clipPath={`url(#${clipId})`}>
              {type === 'area' && areaPath && <path d={areaPath} className="fill-brand opacity-10" />}
              <path d={linePath} className="fill-none stroke-brand" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
              {data.map((d, i) => {
                const highlighted = i === highlightIndex || i === hover
                return (
                  <circle
                    key={d.label}
                    cx={x(i)}
                    cy={y(d.value)}
                    r={highlighted ? 5 : 3}
                    className={cn('transition-all', highlighted ? 'fill-brand' : 'fill-panel stroke-brand')}
                    strokeWidth={2}
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                  />
                )
              })}
            </g>
          )}

        {/* X labels */}
        {data.map((d, i) => (
          <text key={d.label} x={x(i)} y={H - 6} textAnchor="middle" className="fill-text-muted text-[11px]">
            {d.label}
          </text>
        ))}

        {/* Invisible hover columns for the whole plot height (line/area) */}
        {type !== 'bar' &&
          data.map((d, i) => (
            <rect
              key={`h${d.label}`}
              x={padLeft + (innerW / n) * i}
              y={PAD.top}
              width={innerW / n}
              height={innerH}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            />
          ))}
      </svg>

      {(() => {
        // Hover wins; otherwise pin the tooltip to the highlighted bar when asked.
        const tipIndex =
          hover ??
          (highlightTooltip && highlightIndex !== undefined && data[highlightIndex] ? highlightIndex : null)
        if (tipIndex === null) return null
        const pt = data[tipIndex]
        if (!pt) return null
        return (
          <div
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-[8px] bg-tooltip-bg px-[10px] py-[6px] text-xs text-text-on-dark shadow-modal"
            style={{ left: `${(x(tipIndex) / W) * 100}%`, top: `${(y(pt.value) / H) * 100}%` }}
          >
            <span className="font-medium">{pt.label}</span>: {formatValue(pt.value)}
          </div>
        )
      })()}
    </div>
  )
}

/** Donut / proportion chart. */
function Donut({ data, centerLabel, centerSub, formatValue = String, size = 200, className, label }: Readonly<DonutChartProps>) {
  const [hover, setHover] = useState<number | null>(null)
  const total = Math.max(1, data.reduce((s, d) => s + d.value, 0))
  const r = size / 2
  const stroke = size * 0.16
  const radius = r - stroke / 2
  const circ = 2 * Math.PI * radius

  let offset = 0
  const arcs = data.map((d, i) => {
    const frac = d.value / total
    const arc = { d, i, dash: frac * circ, gap: circ - frac * circ, offset: -offset * circ, color: d.colorClassName ?? DONUT_PALETTE[i % DONUT_PALETTE.length] }
    offset += frac
    return arc
  })

  return (
    <div className={cn('flex items-center gap-[20px]', className)}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} role="img" aria-label={label}>
          <circle cx={r} cy={r} r={radius} fill="none" className="stroke-page" strokeWidth={stroke} />
          <g transform={`rotate(-90 ${r} ${r})`}>
            {arcs.map((a) => (
              <circle
                key={a.d.label}
                cx={r}
                cy={r}
                r={radius}
                fill="none"
                strokeWidth={a.i === hover ? stroke + 3 : stroke}
                strokeDasharray={`${a.dash} ${a.gap}`}
                strokeDashoffset={a.offset}
                className={cn('transition-[stroke-width]', a.color)}
                stroke="currentColor"
                onMouseEnter={() => setHover(a.i)}
                onMouseLeave={() => setHover(null)}
              />
            ))}
          </g>
        </svg>
        {(centerLabel || centerSub) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            {centerLabel && <span className="text-lg font-semibold text-text">{centerLabel}</span>}
            {centerSub && <span className="text-xs text-text-muted">{centerSub}</span>}
          </div>
        )}
      </div>
      <ul className="flex flex-col gap-[8px]">
        {arcs.map((a) => (
          <li key={a.d.label} className="flex items-center gap-[8px] text-sm">
            <span className={cn('size-[10px] shrink-0 rounded-full bg-current', a.color)} aria-hidden="true" />
            <span className="text-text">{a.d.label}</span>
            <span className="text-text-muted">{formatValue(a.d.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
