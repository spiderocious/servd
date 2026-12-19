import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function WubiInput({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 14V12.6667H4.44133L5.264 8H3.33333V6.66667H5.49933L6.08667 3.33333H2.66667V2H13.3333V3.33333H7.44067L6.85267 6.66667H12V12.6667H14V14H2ZM10.6667 8H6.618L5.79467 12.6667H10.6667V8Z" fill="currentColor"/>
    </svg>
  )
}
