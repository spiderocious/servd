import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Bus2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 13.3333H4.66683V14C4.66683 14.3682 4.36835 14.6667 4.00016 14.6667H2.66683C2.29864 14.6667 2.00016 14.3682 2.00016 14V8H1.3335V5.33333H2.00016V3.33333C2.00016 2.59695 2.59712 2 3.3335 2H12.6668C13.4032 2 14.0002 2.59695 14.0002 3.33333V5.33333H14.6668V8H14.0002V14C14.0002 14.3682 13.7017 14.6667 13.3335 14.6667H12.0002C11.632 14.6667 11.3335 14.3682 11.3335 14V13.3333ZM3.3335 3.33333V8H12.6668V3.33333H3.3335ZM5.00016 12C5.55245 12 6.00016 11.5523 6.00016 11C6.00016 10.4477 5.55245 10 5.00016 10C4.44788 10 4.00016 10.4477 4.00016 11C4.00016 11.5523 4.44788 12 5.00016 12ZM11.0002 12C11.5524 12 12.0002 11.5523 12.0002 11C12.0002 10.4477 11.5524 10 11.0002 10C10.4479 10 10.0002 10.4477 10.0002 11C10.0002 11.5523 10.4479 12 11.0002 12Z" fill="currentColor"/>
    </svg>
  )
}
