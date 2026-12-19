import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RadioLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 6.66675V5.33341H10.0002V6.66675H3.3335V4.00008H12.6668V6.66675H11.3335ZM4.00016 2.00008V0.666748H5.3335V2.00008H14.0056C14.3708 2.00008 14.6668 2.29671 14.6668 2.66235V13.3378C14.6668 13.7035 14.3633 14.0001 14.0056 14.0001H1.9947C1.62953 14.0001 1.3335 13.7035 1.3335 13.3378V2.66235C1.3335 2.29659 1.63704 2.00008 1.9947 2.00008H4.00016ZM2.66683 3.33341V12.6667H13.3335V3.33341H2.66683ZM5.3335 12.0001C4.22893 12.0001 3.3335 11.1047 3.3335 10.0001C3.3335 8.89548 4.22893 8.00008 5.3335 8.00008C6.43806 8.00008 7.3335 8.89548 7.3335 10.0001C7.3335 11.1047 6.43806 12.0001 5.3335 12.0001Z" fill="currentColor"/>
    </svg>
  )
}
