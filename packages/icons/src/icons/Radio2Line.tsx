import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Radio2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.00016 2.00008V0.666748H5.3335V2.00008H14.0056C14.3708 2.00008 14.6668 2.29671 14.6668 2.66235V13.3378C14.6668 13.7035 14.3633 14.0001 14.0056 14.0001H1.9947C1.62953 14.0001 1.3335 13.7035 1.3335 13.3378V2.66235C1.3335 2.29659 1.63704 2.00008 1.9947 2.00008H4.00016ZM2.66683 3.33341V12.6667H13.3335V3.33341H2.66683ZM6.00016 10.0001C4.8956 10.0001 4.00016 9.10468 4.00016 8.00008C4.00016 6.89548 4.8956 6.00008 6.00016 6.00008C7.10476 6.00008 8.00016 6.89548 8.00016 8.00008C8.00016 9.10468 7.10476 10.0001 6.00016 10.0001ZM9.3335 6.00008H12.0002V7.33341H9.3335V6.00008ZM9.3335 8.66675H12.0002V10.0001H9.3335V8.66675Z" fill="currentColor"/>
    </svg>
  )
}
