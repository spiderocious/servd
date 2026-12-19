import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayListAddFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 12.0001H8.00016V13.3334H1.3335V12.0001ZM1.3335 7.33342H14.6668V8.66675H1.3335V7.33342ZM1.3335 2.66675H14.6668V4.00008H1.3335V2.66675ZM12.0002 12.0001V10.0001H13.3335V12.0001H15.3335V13.3334H13.3335V15.3334H12.0002V13.3334H10.0002V12.0001H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
