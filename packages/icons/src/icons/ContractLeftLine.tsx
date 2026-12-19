import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContractLeftLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.0475 3.28564L10.9903 4.22846L7.88581 7.33302L14.0003 7.33309V8.66642L7.88581 8.66636L10.9903 11.771L10.0475 12.7138L5.33352 7.99969L10.0475 3.28564ZM2.66699 12.6663V3.33299H4.00033V12.6663H2.66699Z" fill="currentColor"/>
    </svg>
  )
}
