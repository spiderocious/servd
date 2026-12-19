import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileTextFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 6.00004V13.995C14 14.3674 13.7035 14.6667 13.3377 14.6667H2.66227C2.29663 14.6667 2 14.3707 2 14.0055V1.99457C2 1.63691 2.29796 1.33337 2.66551 1.33337H9.33333V5.33337C9.33333 5.70156 9.6318 6.00004 10 6.00004H14ZM14 4.66671H10.6667V1.33549L14 4.66671ZM5.33333 4.66671V6.00004H7.33333V4.66671H5.33333ZM5.33333 7.33337V8.66671H10.6667V7.33337H5.33333ZM5.33333 10V11.3334H10.6667V10H5.33333Z" fill="currentColor"/>
    </svg>
  )
}
