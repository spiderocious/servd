import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileShield2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 6.66671H7.33333V11.5882C7.33333 12.63 7.85167 13.6036 8.716 14.1828L9.43793 14.6667H2.66227C2.29663 14.6667 2 14.3707 2 14.0055V1.99457C2 1.63691 2.29796 1.33337 2.66551 1.33337H10.6645L14 4.66671V6.66671ZM8.66667 8.00004H14V11.5882C14 12.1858 13.7029 12.7438 13.2083 13.0752L11.3333 14.3319L9.45833 13.0752C8.96373 12.7438 8.66667 12.1858 8.66667 11.5882V8.00004Z" fill="currentColor"/>
    </svg>
  )
}
