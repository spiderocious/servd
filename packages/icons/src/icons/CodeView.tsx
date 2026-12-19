import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CodeView({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.2998 5.64301L12.2426 4.7002L15.5424 8L12.2426 11.2999L11.2998 10.3571L13.6568 8L11.2998 5.64301ZM4.70016 5.64301L2.34314 8L4.70016 10.3571L3.75735 11.2999L0.45752 8L3.75735 4.7002L4.70016 5.64301Z" fill="currentColor"/>
    </svg>
  )
}
