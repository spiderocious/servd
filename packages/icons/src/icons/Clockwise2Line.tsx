import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Clockwise2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.0572 2.66665L5.83824 1.44769L6.78107 0.504883L9.60947 3.33331L6.78107 6.16174L5.83824 5.21893L7.0572 3.99998H5.33333C4.22877 3.99998 3.33333 4.89541 3.33333 5.99998V8.66667H2V5.99998C2 4.15903 3.49239 2.66665 5.33333 2.66665H7.0572ZM6 7.33333C6 6.96513 6.29848 6.66665 6.66667 6.66665H13.3333C13.7015 6.66665 14 6.96513 14 7.33333V14C14 14.3681 13.7015 14.6667 13.3333 14.6667H6.66667C6.29848 14.6667 6 14.3681 6 14V7.33333ZM7.33333 8V13.3333H12.6667V8H7.33333Z" fill="currentColor"/>
    </svg>
  )
}
