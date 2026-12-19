import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CodeBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM2.66683 3.33333V12.6667H13.3335V3.33333H2.66683ZM13.3335 8L10.9765 10.357L10.0337 9.4142L11.4479 8L10.0337 6.58579L10.9765 5.64298L13.3335 8ZM4.55245 8L5.96666 9.4142L5.02385 10.357L2.66683 8L5.02385 5.64298L5.96666 6.58579L4.55245 8ZM7.49636 11.3333H6.07748L8.50396 4.66667H9.92283L7.49636 11.3333Z" fill="currentColor"/>
    </svg>
  )
}
