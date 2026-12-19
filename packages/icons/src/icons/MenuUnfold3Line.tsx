import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuUnfold3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3333 2.66675H2V4.00008H11.3333V2.66675ZM8.66667 7.33342H2V8.66675H8.66667V7.33342ZM11.3333 12.0001H2V13.3334H11.3333V12.0001ZM10.6597 5.87616L11.6025 4.93335L14.6667 7.99748L11.6025 11.0616L10.6597 10.1188L12.7811 7.99748L10.6597 5.87616Z" fill="currentColor"/>
    </svg>
  )
}
