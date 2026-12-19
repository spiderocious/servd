import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Pushpin2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 2V3.33333H11.3335V7.33333L12.6668 9.33333V10.6667H8.66683V15.3333H7.3335V10.6667H3.3335V9.33333L4.66683 7.33333V3.33333H4.00016V2H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
