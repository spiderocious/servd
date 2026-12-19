import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Map2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 3.33325L6.00016 1.33325L10.0002 3.33325L14.2022 1.53239C14.3714 1.45987 14.5674 1.53825 14.6399 1.70746C14.6576 1.74895 14.6668 1.79363 14.6668 1.83877V12.6666L10.0002 14.6666L6.00016 12.6666L1.79814 14.4675C1.62892 14.54 1.43297 14.4616 1.36045 14.2924C1.34266 14.2509 1.3335 14.2062 1.3335 14.1611V3.33325ZM10.0002 13.1759V4.78388L9.95696 4.80238L6.00016 2.82397V11.216L6.04334 11.1975L10.0002 13.1759Z" fill="currentColor"/>
    </svg>
  )
}
