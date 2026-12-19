import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FontSerif({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.3335 2.66666H12.6668V5.33332H11.6668C11.3335 3.99999 11.3335 3.33332 10.0002 3.33332H6.66683V7.99999H8.66683C9.3335 7.99999 10.0002 7.66666 10.0002 6.66666H10.6668V9.99999H10.0002C10.0002 8.99999 9.3335 8.66666 8.66683 8.66666H6.66683V11.6667C6.66683 13.3333 9.00016 13.3333 9.00016 13.3333V14H3.3335V13.3333C4.66683 13 4.66683 12.3333 4.66683 11.6667V4.99999C4.66683 4.33332 4.66683 3.66666 3.3335 3.33332V2.66666Z" fill="currentColor"/>
    </svg>
  )
}
