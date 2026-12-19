import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function KeyboardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 11.3334H14V12.6667H2V11.3334ZM2 7.33337H4V9.33337H2V7.33337ZM5.33333 7.33337H7.33333V9.33337H5.33333V7.33337ZM2 3.33337H4V5.33337H2V3.33337ZM8.66667 3.33337H10.6667V5.33337H8.66667V3.33337ZM12 3.33337H14V5.33337H12V3.33337ZM8.66667 7.33337H10.6667V9.33337H8.66667V7.33337ZM12 7.33337H14V9.33337H12V7.33337ZM5.33333 3.33337H7.33333V5.33337H5.33333V3.33337Z" fill="currentColor"/>
    </svg>
  )
}
