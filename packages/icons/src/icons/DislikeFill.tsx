import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DislikeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.87201 0.928955L14.1285 13.1855L13.1857 14.1283L10.6879 11.6303L8.00017 14.3234L2.34786 8.66202C0.988072 7.13962 0.995559 4.82678 2.37033 3.31308L0.929199 1.87177L1.87201 0.928955ZM13.4954 3.1716C15.0038 4.68317 15.0556 7.09136 13.6527 8.66202L12.563 9.75269L4.84043 2.03036C5.95301 1.89292 7.1123 2.22248 8.0009 3.01904C9.56697 1.61336 11.987 1.66002 13.4954 3.1716Z" fill="currentColor"/>
    </svg>
  )
}
