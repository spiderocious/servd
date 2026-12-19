import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TruckFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3332 5.33325H13.3332L15.3332 8.03705V11.9999H13.9762C13.8144 13.1307 12.842 13.9999 11.6665 13.9999C10.491 13.9999 9.51857 13.1307 9.35677 11.9999H5.97621C5.81446 13.1307 4.842 13.9999 3.6665 13.9999C2.49101 13.9999 1.51854 13.1307 1.3568 11.9999H0.666504V3.99992C0.666504 3.63173 0.964984 3.33325 1.33317 3.33325H10.6665C11.0347 3.33325 11.3332 3.63173 11.3332 3.99992V5.33325ZM11.3332 6.66659V8.66659H13.9998V8.47659L12.661 6.66659H11.3332Z" fill="currentColor"/>
    </svg>
  )
}
