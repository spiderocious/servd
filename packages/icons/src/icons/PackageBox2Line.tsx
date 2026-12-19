import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PackageBox2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.22656 11.68H11.6799" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M4.01337 1.86664L1.8667 4.84625V5.27191H14.1334V4.84625L11.9867 1.86664H4.01337Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M8 1.86664V5.23997" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M1.8667 14.1333V5.27173L14.1334 5.27234V14.1333H1.8667Z" strokeWidth="1.28" stroke="currentColor"/>
    </svg>
  )
}
