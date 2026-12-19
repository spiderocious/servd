import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FloodLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6666 11.6481C11.3742 12.2815 12.3088 12.6666 13.3332 12.6666H14.6665V13.9999H13.3332C12.3617 13.9999 11.4509 13.7402 10.6664 13.2863C9.88264 13.74 8.97157 13.9999 7.99984 13.9999C7.02837 13.9999 6.11755 13.7402 5.33306 13.2863C4.5493 13.74 3.63826 13.9999 2.6665 13.9999H1.33317V12.6666H2.6665C3.69126 12.6666 4.626 12.2813 5.33326 11.6481C6.04092 12.2815 6.97544 12.6666 7.99984 12.6666C9.02457 12.6666 9.95937 12.2813 10.6666 11.6481ZM8.3821 1.02128L8.4483 1.07425L15.3332 7.33325H13.3332V11.3333C12.8657 11.3333 12.417 11.2531 12 11.1057L11.9998 6.10457L7.99984 2.46791L3.99984 6.10391L4.00067 11.1054C3.64304 11.2319 3.262 11.3089 2.86582 11.3284L2.6665 11.3333V7.33325H0.666504L7.55137 1.07425C7.7845 0.862352 8.13024 0.844692 8.3821 1.02128Z" fill="currentColor"/>
    </svg>
  )
}
