import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function KickFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 2H14V14H2V2ZM7.04247 3.69075H4.16968V12.309H7.04247V10.3938H8.00007V11.3514H8.9576V12.309H11.8303V9.4362H10.8727V8.4786H9.9152V7.52107H10.8727V6.56347H11.8303V3.69075H8.9576V4.64833H8.00007V5.60589H7.04247V3.69075Z" fill="currentColor"/>
    </svg>
  )
}
