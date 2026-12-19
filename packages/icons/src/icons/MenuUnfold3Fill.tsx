import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuUnfold3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3333 2.66675H2V4.00008H11.3333V2.66675ZM8.66667 7.33342H2V8.66675H8.66667V7.33342ZM11.3333 12.0001H2V13.3334H11.3333V12.0001ZM11.3333 11.3334V4.66675L14.6667 7.99981L11.3333 11.3334Z" fill="currentColor"/>
    </svg>
  )
}
