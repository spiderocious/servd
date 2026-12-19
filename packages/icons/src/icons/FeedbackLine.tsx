import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FeedbackLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.3032 12.6667L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V12C14.6668 12.3682 14.3684 12.6667 14.0002 12.6667H4.3032ZM2.66683 12.2567L3.84204 11.3333H13.3335V3.33333H2.66683V12.2567ZM7.3335 8.66667H8.66683V10H7.3335V8.66667ZM7.3335 4.66667H8.66683V8H7.3335V4.66667Z" fill="currentColor"/>
    </svg>
  )
}
