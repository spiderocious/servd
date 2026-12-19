import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Strikethrough2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66667 6.00001H7.33333V4.00001H3.33333V2.66667H12.6667V4.00001H8.66667V6.00001ZM8.66667 10V13.3333H7.33333V10H8.66667ZM2 7.33334H14V8.66667H2V7.33334Z" fill="currentColor"/>
    </svg>
  )
}
