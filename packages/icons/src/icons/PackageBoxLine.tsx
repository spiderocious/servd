import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PackageBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0423 4.67678L8.0002 1.35364L1.95801 4.67685V11.3231L8.0002 14.6463L14.0423 11.3232V4.67678Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M14.0423 4.67683L8.0002 7.99996L1.95801 4.67676" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M8 7.99988V14.3441" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M11.0213 9.20829V6.18725L5.28125 3.01514" strokeWidth="1.28" stroke="currentColor"/>
    </svg>
  )
}
