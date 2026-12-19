import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MicLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00003 2.00008C6.89543 2.00008 6 2.89551 6 4.00008V6.66675C6 7.77135 6.89543 8.66675 8.00003 8.66675C9.10456 8.66675 10 7.77135 10 6.66675V4.00008C10 2.89551 9.10456 2.00008 8.00003 2.00008ZM8.00003 0.666748C9.84096 0.666748 11.3334 2.15913 11.3334 4.00008V6.66675C11.3334 8.50768 9.84096 10.0001 8.00003 10.0001C6.15905 10.0001 4.66667 8.50768 4.66667 6.66675V4.00008C4.66667 2.15913 6.15905 0.666748 8.00003 0.666748ZM2.03662 7.33342H3.38059C3.70408 9.59495 5.64902 11.3334 8.00003 11.3334C10.351 11.3334 12.2959 9.59495 12.6194 7.33342H13.9634C13.656 10.1145 11.4478 12.3227 8.66669 12.6301V15.3334H7.33336V12.6301C4.55225 12.3227 2.34405 10.1145 2.03662 7.33342Z" fill="currentColor"/>
    </svg>
  )
}
