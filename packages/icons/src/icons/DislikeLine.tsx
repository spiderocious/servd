import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DislikeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.87201 0.928955L14.1285 13.1855L13.1857 14.1283L10.6879 11.6303L8.00017 14.3234L2.34786 8.66202C0.988072 7.13962 0.995559 4.82678 2.37033 3.31308L0.929199 1.87177L1.87201 0.928955ZM3.32023 7.74882L8.00017 12.4362L9.74523 10.6876L3.31487 4.25751C2.45227 5.25512 2.44775 6.74736 3.32023 7.74882ZM13.4954 3.1716C15.0038 4.68317 15.0556 7.09136 13.6527 8.66202L12.563 9.75269L11.6203 8.81002L12.6803 7.74882C13.596 6.69782 13.5462 5.11019 12.5516 4.11342C11.5522 3.11198 9.9387 3.07137 8.89157 4.01128L8.00157 4.81018L7.11097 4.01189C6.8777 3.80279 6.61675 3.64219 6.34095 3.52984L4.84043 2.03036C5.95301 1.89292 7.1123 2.22248 8.0009 3.01904C9.56697 1.61336 11.987 1.66002 13.4954 3.1716Z" fill="currentColor"/>
    </svg>
  )
}
