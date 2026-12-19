import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Anticlockwise2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 2.66675H10.6667C12.5076 2.66675 14 4.15913 14 6.00008V8.66675H12.6667V6.00008C12.6667 4.89551 11.7713 4.00008 10.6667 4.00008H9.33333V6.00008L6 3.33341L9.33333 0.666748V2.66675ZM10 7.33342V14.0001C10 14.3683 9.70153 14.6667 9.33333 14.6667H2.66667C2.29848 14.6667 2 14.3683 2 14.0001V7.33342C2 6.96521 2.29848 6.66675 2.66667 6.66675H9.33333C9.70153 6.66675 10 6.96521 10 7.33342Z" fill="currentColor"/>
    </svg>
  )
}
