import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Html5Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 12.1185L4.92055 11.2814L4.70113 8.91845H6.21437L6.3203 10.1481L8 10.5925L9.67967 10.1481L9.85373 8.23699H4.64061L4.2169 3.78511H11.7831L11.6318 5.25918H5.88146L6.01765 6.76285H11.4956L11.0795 11.2814L8 12.1185ZM2 1.33325H14L12.918 13.3333L8 14.6666L3.08197 13.3333L2 1.33325ZM3.45896 2.66659L4.32657 12.2892L8 13.2851L11.6734 12.2892L12.5411 2.66659H3.45896Z" fill="currentColor"/>
    </svg>
  )
}
