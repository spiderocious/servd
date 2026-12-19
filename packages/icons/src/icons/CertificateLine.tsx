import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CertificateLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 1.33337C13.7015 1.33337 14 1.63185 14 2.00004V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V2.00004C2 1.63185 2.29848 1.33337 2.66667 1.33337H13.3333ZM3.33333 13.3334H12.6667V2.66671H3.33333V13.3334ZM8.9798 7.98504L11.1699 8.30344L9.58527 9.84837L9.959 12.03L8 11L6.04037 12.03L6.41471 9.84837L4.83008 8.30344L7.0202 7.98504L8 6.00004L8.9798 7.98504ZM10.6667 5.33337H5.33333V4.00004H10.6667V5.33337Z" fill="currentColor"/>
    </svg>
  )
}
