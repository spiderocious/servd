import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function WeightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.3336 3.99992C9.3336 4.7363 8.7366 5.33325 8.00027 5.33325C7.26387 5.33325 6.66693 4.7363 6.66693 3.99992C6.66693 3.26354 7.26387 2.66659 8.00027 2.66659C8.7366 2.66659 9.3336 3.26354 9.3336 3.99992ZM10.3101 5.33325C10.5371 4.94102 10.6669 4.48563 10.6669 3.99992C10.6669 2.52716 9.473 1.33325 8.00027 1.33325C6.52748 1.33325 5.33357 2.52716 5.33357 3.99992C5.33357 4.48563 5.46344 4.94102 5.69033 5.33325H3.37744C3.05259 5.33325 2.77504 5.56739 2.7203 5.88759L1.46673 13.2209C1.39713 13.6281 1.71079 13.9999 2.12388 13.9999H13.8766C14.2897 13.9999 14.6033 13.6281 14.5337 13.2209L13.2802 5.88759C13.2255 5.56739 12.9479 5.33325 12.6231 5.33325H10.3101ZM8.00027 6.66659H12.0607L13.0863 12.6666H2.91417L3.93981 6.66659H8.00027Z" fill="currentColor"/>
    </svg>
  )
}
