import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MarkdownFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM4.66683 10.3333V7.66667L6.00016 9L7.3335 7.66667V10.3333H8.66683V5.66667H7.3335L6.00016 7L4.66683 5.66667H3.3335V10.3333H4.66683ZM12.0002 8.33333V5.66667H10.6668V8.33333H9.3335L11.3335 10.3333L13.3335 8.33333H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
