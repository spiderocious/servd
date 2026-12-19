import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SurgicalMaskFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.3234 2.08083L13.495 3.37373C13.7918 3.44793 14 3.71459 14 4.0205V4.66635L14.6667 4.66665C15.4 4.66665 16 5.26665 16 5.99998V8C16 9.10453 15.1046 10 14 10L13.7193 10.0002C13.3629 10.9001 12.685 11.6575 11.7889 12.1055L8.59627 13.7019C8.22093 13.8895 7.77907 13.8895 7.40373 13.7019L4.21115 12.1055C3.31501 11.6575 2.63715 10.9001 2.28075 10.0002L2 10C0.895433 10 0 9.10453 0 8V5.99998C0 5.2636 0.596953 4.66665 1.33333 4.66665L2 4.66635V4.0205C2 3.71459 2.2082 3.44793 2.50497 3.37373L7.6766 2.08083C7.88893 2.02775 8.11107 2.02775 8.3234 2.08083ZM2 5.99998H1.33333V8C1.33333 8.3682 1.63181 8.66667 2 8.66667V5.99998ZM14.6667 5.99998H14V8.66667C14.3682 8.66667 14.6667 8.3682 14.6667 8V5.99998Z" fill="currentColor"/>
    </svg>
  )
}
