import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Menu3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 2.66675H14V4.00008H2V2.66675ZM6 7.33342H14V8.66675H6V7.33342ZM2 12.0001H14V13.3334H2V12.0001Z" fill="currentColor"/>
    </svg>
  )
}
