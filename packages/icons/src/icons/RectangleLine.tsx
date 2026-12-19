import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RectangleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2.66675H14.0002C14.3684 2.66675 14.6668 2.96523 14.6668 3.33341V12.6667C14.6668 13.0349 14.3684 13.3334 14.0002 13.3334H2.00016C1.63198 13.3334 1.3335 13.0349 1.3335 12.6667V3.33341C1.3335 2.96523 1.63198 2.66675 2.00016 2.66675ZM2.66683 4.00008V12.0001H13.3335V4.00008H2.66683Z" fill="currentColor"/>
    </svg>
  )
}
