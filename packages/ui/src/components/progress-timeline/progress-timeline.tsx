import { cn } from '@servd/core'
import { Check } from '@icons'

export interface TimelineStep {
  title: string
  /** Small grey line under the title ("Today, 6:10 pm"). */
  detail?: string
  state: 'done' | 'active' | 'pending'
}

export interface ProgressTimelineProps {
  steps: ReadonlyArray<TimelineStep>
  className?: string
}

/**
 * ProgressTimeline — a compact vertical status timeline: a green tick for done, a brand ring for the current
 * step, an empty ring for what is still to come, joined by a hairline ("Requested by … · Processing with your
 * bank · Paid into your account"). Presentational.
 */
export function ProgressTimeline({ steps, className }: Readonly<ProgressTimelineProps>) {
  return (
    <ol className={cn('m-0 flex list-none flex-col p-0', className)}>
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-[12px] pb-[14px] last:pb-0">
          {i < steps.length - 1 ? <span aria-hidden="true" className="absolute top-[18px] bottom-[-2px] left-[7px] w-px bg-border" /> : null}
          <span
            aria-hidden="true"
            className={cn(
              'z-[1] mt-[2px] flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full border',
              s.state === 'done' && 'border-positive bg-positive text-text-on-dark',
              s.state === 'active' && 'border-brand bg-brand-muted',
              s.state === 'pending' && 'border-border bg-panel',
            )}
          >
            {s.state === 'done' ? <Check size={10} /> : null}
          </span>
          <div className="flex flex-col gap-[1px]" aria-current={s.state === 'active' ? 'step' : undefined}>
            <p className={cn('text-[13px] leading-[18px]', s.state === 'pending' ? 'text-text-muted' : 'font-medium text-text')}>{s.title}</p>
            {s.detail ? <p className="text-[12px] leading-4 text-text-muted">{s.detail}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
