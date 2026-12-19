import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TaskLineIcons({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6667 2.66659H3.33333V13.3333H12.6667V2.66659ZM2 1.99445C2 1.62929 2.29833 1.33325 2.66567 1.33325H13.3331C13.7013 1.33325 13.9997 1.63173 13.9998 1.99992L14 13.9949C14 14.3659 13.7034 14.6666 13.3377 14.6666H2.66227C2.29651 14.6666 2 14.3631 2 14.0054V1.99445ZM7.5286 8.74745L10.357 5.91904L11.2998 6.86185L7.5286 10.6331L4.93587 8.04038L5.87868 7.09752L7.5286 8.74745Z" fill="currentColor"/>
    </svg>
  )
}
