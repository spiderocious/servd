import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AnticlockwiseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 6H14C14.3681 6 14.6667 6.29848 14.6667 6.66667V13.3333C14.6667 13.7015 14.3681 14 14 14H7.33333C6.96513 14 6.66664 13.7015 6.66664 13.3333V6.66667C6.66664 6.29848 6.96513 6 7.33333 6ZM8 7.33333V12.6667H13.3333V7.33333H8ZM3.99997 7.0572L5.21893 5.83824L6.16174 6.78107L3.33331 9.60947L0.504883 6.78107L1.44769 5.83824L2.66664 7.0572V5.33333C2.66664 3.49239 4.15903 2 5.99997 2H8.66667V3.33333H5.99997C4.89541 3.33333 3.99997 4.22877 3.99997 5.33333V7.0572Z" fill="currentColor"/>
    </svg>
  )
}
