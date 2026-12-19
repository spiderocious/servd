import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoonFoggyLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6668 13.5563V12.0899C11.7997 11.4911 12.6748 10.4697 13.0824 9.23572C12.7286 9.30018 12.3667 9.33325 12.0002 9.33325C8.68643 9.33325 6.00016 6.64698 6.00016 3.33327C6.00016 3.30287 6.00039 3.2725 6.00084 3.24216C4.69447 3.93242 3.7354 5.18379 3.4338 6.66658H2.07866C2.52933 3.82542 4.86933 1.61329 7.77096 1.35791C7.4903 1.95779 7.3335 2.62722 7.3335 3.33327C7.3335 5.9106 9.42283 7.99992 12.0002 7.99992C12.9835 7.99992 13.8958 7.69578 14.6482 7.17645C14.6605 7.33818 14.6668 7.50165 14.6668 7.66658C14.6668 10.3404 13.0099 12.6272 10.6668 13.5563ZM4.66683 13.3333H9.3335V14.6666H4.66683V13.3333ZM2.66683 7.99992H6.66683V9.33325H2.66683V7.99992ZM1.3335 10.6666H8.00016V11.9999H1.3335V10.6666Z" fill="currentColor"/>
    </svg>
  )
}
