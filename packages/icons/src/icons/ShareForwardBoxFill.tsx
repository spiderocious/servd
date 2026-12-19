import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShareForwardBoxFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.00016 2.00008V3.33341H2.66683V12.6667H13.3335V6.66675H14.6668V13.3334C14.6668 13.7016 14.3684 14.0001 14.0002 14.0001H2.00016C1.63198 14.0001 1.3335 13.7016 1.3335 13.3334V2.66675C1.3335 2.29856 1.63198 2.00008 2.00016 2.00008H6.00016ZM10.6668 3.33341V0.666748L15.3335 4.66675H9.3335C8.5971 4.66675 8.00016 5.2637 8.00016 6.00008V10.0001H6.66683V6.00008C6.66683 4.52732 7.86076 3.33341 9.3335 3.33341H10.6668Z" fill="currentColor"/>
    </svg>
  )
}
