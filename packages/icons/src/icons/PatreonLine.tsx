import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PatreonLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.0007 11.3333C7.2392 11.3333 5.00065 9.09465 5.00065 6.33325C5.00065 3.57183 7.2392 1.33325 10.0007 1.33325C12.7621 1.33325 15.0007 3.57183 15.0007 6.33325C15.0007 9.09465 12.7621 11.3333 10.0007 11.3333ZM10.0007 9.99992C12.0257 9.99992 13.6673 8.35832 13.6673 6.33325C13.6673 4.30821 12.0257 2.66659 10.0007 2.66659C7.9756 2.66659 6.33398 4.30821 6.33398 6.33325C6.33398 8.35832 7.9756 9.99992 10.0007 9.99992ZM1.33398 1.33325H4.66732V14.6666H1.33398V1.33325ZM2.66732 2.66659V13.3333H3.33398V2.66659H2.66732Z" fill="currentColor"/>
    </svg>
  )
}
