import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RadioFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 6.66675H13.3335V4.00008H2.66683V6.66675H10.0002V5.33341H11.3335V6.66675ZM4.00016 2.00008V0.666748H5.3335V2.00008H14.0056C14.3708 2.00008 14.6668 2.29671 14.6668 2.66235V13.3378C14.6668 13.7035 14.3633 14.0001 14.0056 14.0001H1.9947C1.62953 14.0001 1.3335 13.7035 1.3335 13.3378V2.66235C1.3335 2.29659 1.63704 2.00008 1.9947 2.00008H4.00016ZM4.66683 12.6667C5.7714 12.6667 6.66683 11.7713 6.66683 10.6667C6.66683 9.56215 5.7714 8.66675 4.66683 8.66675C3.56226 8.66675 2.66683 9.56215 2.66683 10.6667C2.66683 11.7713 3.56226 12.6667 4.66683 12.6667Z" fill="currentColor"/>
    </svg>
  )
}
