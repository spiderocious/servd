import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PageSeparator({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 14V11.3333H4.66683V14H3.3335V10.6667C3.3335 10.2985 3.63198 10 4.00016 10H12.0002C12.3684 10 12.6668 10.2985 12.6668 10.6667V14H11.3335ZM4.66683 2V4.66667H11.3335V2H12.6668V5.33333C12.6668 5.70152 12.3684 6 12.0002 6H4.00016C3.63198 6 3.3335 5.70152 3.3335 5.33333V2H4.66683ZM1.3335 6L4.00016 8L1.3335 10V6ZM14.6668 6V10L12.0002 8L14.6668 6Z" fill="currentColor"/>
    </svg>
  )
}
