import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function OpenSourceFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00067 1.33325C11.6825 1.33325 14.6673 4.31802 14.6673 7.99992C14.6673 10.7534 12.998 13.1171 10.6162 14.1339L8.9372 9.76752C9.56986 9.43165 10.0007 8.76612 10.0007 7.99992C10.0007 6.89532 9.1052 5.99992 8.00067 5.99992C6.89607 5.99992 6.00065 6.89532 6.00065 7.99992C6.00065 8.76639 6.43177 9.43212 7.06473 9.76785L5.38575 14.1342C3.0036 13.1175 1.33398 10.7537 1.33398 7.99992C1.33398 4.31802 4.31875 1.33325 8.00067 1.33325Z" fill="currentColor"/>
    </svg>
  )
}
