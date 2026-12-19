import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatFollowUpFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 2C14.3684 2 14.6668 2.29848 14.6668 2.66667V12C14.6668 12.3682 14.3684 12.6667 14.0002 12.6667H4.3035L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002ZM11.3335 4.66667H10.0002V10H11.3335V4.66667ZM7.3335 5.33333H6.00016V6.666L4.66683 6.66667V8L6.00016 7.99933V9.33333H7.3335V7.99933L8.66683 8V6.66667L7.3335 6.666V5.33333Z" fill="currentColor"/>
    </svg>
  )
}
