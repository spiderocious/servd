import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NavigationFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.93296 1.53322L14.4701 5.71228C14.6448 5.77049 14.7392 5.95927 14.681 6.13392C14.65 6.22693 14.5796 6.30159 14.4885 6.338L8.6668 8.66673L5.71667 14.5669C5.63434 14.7316 5.43412 14.7983 5.26946 14.716C5.18588 14.6742 5.12368 14.5993 5.09802 14.5094L1.50705 1.94102C1.45648 1.76401 1.55897 1.57951 1.73598 1.52894C1.80058 1.51049 1.86924 1.51197 1.93296 1.53322Z" fill="currentColor"/>
    </svg>
  )
}
