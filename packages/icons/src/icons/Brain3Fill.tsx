import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Brain3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.0002 3.18876V5.1139L14.6668 6.07614V9.92443L12.9995 10.8874L13.0002 12.8118L9.66683 14.7363L8.66683 14.1588V12H7.3335V14.1582L6.3335 14.7363L3.00016 12.8118V10.8874L1.3335 9.9251L1.33415 6.07548L3.00016 5.11324V3.18942L6.3335 1.26494L7.3335 1.84241V3.99996H8.66683V1.84176L9.6675 1.26428L13.0002 3.18876Z" fill="currentColor"/>
    </svg>
  )
}
