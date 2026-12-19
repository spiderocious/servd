import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Html5Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 12.1185L11.0795 11.2814L11.4956 6.76285H6.01765L5.88146 5.25918H11.6318L11.7831 3.78511H4.2169L4.64061 8.23699H9.85373L9.67967 10.1481L8 10.5925L6.3203 10.1481L6.21437 8.91845H4.70113L4.92055 11.2814L8 12.1185ZM2 1.33325H14L12.918 13.3333L8 14.6666L3.08197 13.3333L2 1.33325Z" fill="currentColor"/>
    </svg>
  )
}
