import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SendPlaneLine({ size = 16, ...props }: Readonly<IconProps>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M14.4843 1.97129L10.8488 14.6955C10.7482 15.0477 10.5318 15.0637 10.3707 14.7417L7.33317 8.66667L1.28177 6.24613C0.941986 6.11022 0.946192 5.90682 1.30447 5.78739L14.0286 1.54601C14.3809 1.42857 14.583 1.62577 14.4843 1.97129ZM12.69 3.39765L4.54131 6.1139L8.29904 7.617L10.3262 11.6712L12.69 3.39765Z" fill="currentColor"/>
    </svg>
  )
}
