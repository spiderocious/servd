import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MarkdownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM2.66683 3.33333V12.6667H13.3335V3.33333H2.66683ZM4.66683 10.3333H3.3335V5.66667H4.66683L6.00016 7L7.3335 5.66667H8.66683V10.3333H7.3335V7.66667L6.00016 9L4.66683 7.66667V10.3333ZM12.0002 8.33333H13.3335L11.3335 10.3333L9.3335 8.33333H10.6668V5.66667H12.0002V8.33333Z" fill="currentColor"/>
    </svg>
  )
}
