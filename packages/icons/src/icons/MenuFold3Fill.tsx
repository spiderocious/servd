import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuFold3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 2.66675H4.66667V4.00008H14V2.66675ZM14 7.33342H7.33333V8.66675H14V7.33342ZM14 12.0001H4.66667V13.3334H14V12.0001ZM5.33333 11.3334V4.66675L2 7.99981L5.33333 11.3334Z" fill="currentColor"/>
    </svg>
  )
}
