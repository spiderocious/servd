import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileShieldFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 4.66671V13.995C14 14.3674 13.7035 14.6667 13.3377 14.6667H2.66227C2.29663 14.6667 2 14.3707 2 14.0055V1.99457C2 1.63691 2.29796 1.33337 2.66551 1.33337H10.6645L14 4.66671ZM5.33333 5.33337V9.06684C5.33333 9.63311 5.6304 10.1618 6.12498 10.4759L8 11.6667L9.875 10.4759C10.3696 10.1618 10.6667 9.63311 10.6667 9.06684V5.33337H5.33333ZM6.66667 6.66671H9.33333V9.06684C9.33333 9.17197 9.27353 9.27844 9.1602 9.35037L8 10.0872L6.8398 9.35037C6.72647 9.27844 6.66667 9.17197 6.66667 9.06684V6.66671Z" fill="currentColor"/>
    </svg>
  )
}
