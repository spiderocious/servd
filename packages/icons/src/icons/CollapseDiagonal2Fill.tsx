import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CollapseDiagonal2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.33339 7.3334H7.3334V2.33339L5.30479 4.36198L3.13812 2.19531L2.19531 3.13812L4.36198 5.30479L2.33339 7.3334ZM13.6667 8.66667H8.66667V13.6667L10.6953 11.6381L12.8619 13.8047L13.8047 12.8619L11.6381 10.6953L13.6667 8.66667Z" fill="currentColor"/>
    </svg>
  )
}
