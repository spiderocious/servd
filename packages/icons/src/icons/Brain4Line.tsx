import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Brain4Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.0002 3.18876V5.1139L14.6668 6.07614V9.92443L12.9995 10.8874L13.0002 12.8118L9.66683 14.7363L8.00016 13.774L6.3335 14.7363L3.00016 12.8118V10.8874L1.3335 9.9251L1.33415 6.07548L3.00016 5.11324V3.18942L6.3335 1.26494L7.9995 2.22718L9.6675 1.26428L13.0002 3.18876ZM8.66683 3.38148L8.66616 5.61519L10.6428 6.75583L9.9761 7.91076L7.3335 6.38473V3.38212L6.3335 2.80465L4.33284 3.95895V5.88343L2.66683 6.84503V9.15556L4.3335 10.1178V12.0423L6.3335 13.1972L7.3335 12.6191L7.33416 10.3847L5.35758 9.24343L6.02425 8.08916L8.6675 9.61523V12.6198L9.66683 13.1972L11.6668 12.0416V10.1178L13.3335 9.1549V6.8463L11.6662 5.88343L11.6668 3.9583L9.6675 2.804L8.66683 3.38148Z" fill="currentColor"/>
    </svg>
  )
}
