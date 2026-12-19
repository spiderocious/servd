import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Mic2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99991 2.00008C6.89531 2.00008 5.99989 2.89551 5.99989 4.00008V8.00008C5.99989 9.10468 6.89531 10.0001 7.99991 10.0001C9.10444 10.0001 9.99991 9.10468 9.99991 8.00008V4.00008C9.99991 2.89551 9.10444 2.00008 7.99991 2.00008ZM7.99991 0.666748C9.84084 0.666748 11.3332 2.15913 11.3332 4.00008V8.00008C11.3332 9.84101 9.84084 11.3334 7.99991 11.3334C6.15894 11.3334 4.66656 9.84101 4.66656 8.00008V4.00008C4.66656 2.15913 6.15894 0.666748 7.99991 0.666748ZM1.46143 9.30775L2.76912 9.04622C3.25531 11.4908 5.41243 13.3334 7.99991 13.3334C10.5874 13.3334 12.7444 11.4908 13.2306 9.04622L14.5384 9.30775C13.9306 12.3635 11.2342 14.6667 7.99991 14.6667C4.76556 14.6667 2.06917 12.3635 1.46143 9.30775Z" fill="currentColor"/>
    </svg>
  )
}
