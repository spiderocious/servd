import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CollapseDiagonalFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.6667 7.3334H8.66667V2.33339L10.6953 4.36198L12.8619 2.19531L13.8047 3.13812L11.6381 5.30479L13.6667 7.3334ZM2.33339 8.66667H7.3334V13.6667L5.30479 11.6381L3.13812 13.8047L2.19531 12.8619L4.36198 10.6953L2.33339 8.66667Z" fill="currentColor"/>
    </svg>
  )
}
