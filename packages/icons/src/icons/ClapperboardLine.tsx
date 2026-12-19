import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ClapperboardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.99888 4.66667L5.53848 2H7.9989L6.45928 4.66667H3.99888ZM7.9989 4.66667L9.5385 2H11.9989L10.4593 4.66667H7.9989ZM11.9989 4.66667L13.5385 2H14.0056C14.3708 2 14.6668 2.29663 14.6668 2.66227V13.3377C14.6668 13.7035 14.3633 14 14.0056 14H1.9947C1.62953 14 1.3335 13.7034 1.3335 13.3377V2.66227C1.3335 2.29651 1.63704 2 1.9947 2H3.99888L2.66683 4.30717V12.6667H13.3335V4.66667H11.9989Z" fill="currentColor"/>
    </svg>
  )
}
