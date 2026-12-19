import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatPollFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 2C14.3684 2 14.6668 2.29848 14.6668 2.66667V12C14.6668 12.3682 14.3684 12.6667 14.0002 12.6667H4.3035L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002ZM8.66683 4.66667H7.3335V10H8.66683V4.66667ZM11.3335 6H10.0002V10H11.3335V6ZM6.00016 7.33333H4.66683V10H6.00016V7.33333Z" fill="currentColor"/>
    </svg>
  )
}
