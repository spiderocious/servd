import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightLongLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3331 8.66657L1.33301 7.3333H12.1143L9.48114 4.70013L10.4239 3.75732L14.6666 7.99997L10.4239 12.2426L9.48114 11.2998L12.1143 8.66664L1.3331 8.66657Z" fill="currentColor"/>
    </svg>
  )
}
