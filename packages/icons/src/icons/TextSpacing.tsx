import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TextSpacing({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66683 11.3333H11.3335V9.66667L13.6668 12L11.3335 14.3333V12.6667H4.66683V14.3333L2.3335 12L4.66683 9.66667V11.3333ZM8.66683 4.00001V10H7.3335V4.00001H3.3335V2.66667H12.6668V4.00001H8.66683Z" fill="currentColor"/>
    </svg>
  )
}
