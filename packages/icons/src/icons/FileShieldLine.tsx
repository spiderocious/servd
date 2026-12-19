import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileShieldLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 5.33337V2.66671H3.33333V13.3334H12.6667V6.00004H10.6667V9.07971C10.6667 9.64277 10.3696 10.1686 9.875 10.481L8 11.6652L6.12498 10.481C5.6304 10.1686 5.33333 9.64277 5.33333 9.07971V5.33337H9.33333ZM14 5.33337V13.9955C14 14.3668 13.7035 14.6667 13.3377 14.6667H2.66227C2.29663 14.6667 2 14.3707 2 14.0055V1.99457C2 1.63691 2.29913 1.33337 2.66814 1.33337H9.99787L14 5.33337ZM6.66667 9.07971C6.66667 9.17991 6.7248 9.28284 6.83693 9.35371L8 10.0882L9.16307 9.35371C9.2752 9.28284 9.33333 9.17991 9.33333 9.07971V6.66671H6.66667V9.07971Z" fill="currentColor"/>
    </svg>
  )
}
