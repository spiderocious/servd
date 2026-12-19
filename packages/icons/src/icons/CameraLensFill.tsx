import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CameraLensFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.55167 14.5088L9.53976 9.33325L11.8944 13.4116C10.7988 14.2013 9.45383 14.6666 8.00016 14.6666C7.5027 14.6666 7.01803 14.6121 6.55167 14.5088ZM5.26006 14.0793C3.54116 13.3033 2.21027 11.8197 1.6387 9.99992H7.61523L5.26006 14.0793ZM1.36642 8.66658C1.34464 8.44732 1.3335 8.22492 1.3335 7.99992C1.3335 6.26181 1.99865 4.67905 3.0883 3.49231L6.07566 8.66658H1.36642ZM4.10594 2.58826C5.20148 1.79852 6.54649 1.33325 8.00016 1.33325C8.49763 1.33325 8.9823 1.38773 9.44863 1.49105L6.46056 6.66658L4.10594 2.58826ZM10.7402 1.92059C12.4592 2.69655 13.79 4.1801 14.3616 5.99992H8.3851L10.7402 1.92059ZM14.6339 7.33325C14.6557 7.55252 14.6668 7.77492 14.6668 7.99992C14.6668 9.73805 14.0017 11.3208 12.912 12.5075L9.9247 7.33325H14.6339Z" fill="currentColor"/>
    </svg>
  )
}
