import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatFollowUpLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 2C14.3684 2 14.6668 2.29848 14.6668 2.66667V12C14.6668 12.3682 14.3684 12.6667 14.0002 12.6667H4.3035L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002ZM13.3335 3.33333H2.66683V12.2567L3.84238 11.3333H13.3335V3.33333ZM11.3335 4.66667V10H10.0002V4.66667H11.3335ZM7.3335 5.33333V6.666L8.66683 6.66667V8L7.3335 7.99933V9.33333H6.00016V7.99933L4.66683 8V6.66667L6.00016 6.666V5.33333H7.3335Z" fill="currentColor"/>
    </svg>
  )
}
