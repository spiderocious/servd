import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TornadoFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2H14.6668V3.33333H1.3335V2ZM2.66683 4.66667H13.3335V6H2.66683V4.66667ZM5.3335 7.33333H14.6668V8.66667H5.3335V7.33333ZM6.66683 10H12.0002V11.3333H6.66683V10ZM5.3335 12.6667H9.3335V14H5.3335V12.6667Z" fill="currentColor"/>
    </svg>
  )
}
