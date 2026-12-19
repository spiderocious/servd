import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TaskFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 1.99998V14.0054C14 14.3706 13.7034 14.6666 13.3377 14.6666H2.66227C2.29651 14.6666 2 14.3631 2 14.0054V1.99451C2 1.62935 2.29663 1.33331 2.66227 1.33331H13.3333C13.7015 1.33331 14 1.63179 14 1.99998ZM7.5286 8.74751L5.87868 7.09758L4.93587 8.04045L7.5286 10.6331L11.2998 6.86191L10.357 5.9191L7.5286 8.74751Z" fill="currentColor"/>
    </svg>
  )
}
