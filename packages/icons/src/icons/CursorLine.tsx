import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CursorLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.2584 8.99841L11.9604 13.6745L8.82803 14.8146L7.1261 10.1385L4.52686 11.7687L5.6059 1.08887L13.2973 8.57648L10.2584 8.99841ZM10.2514 12.8776L8.44136 7.90461L10.4143 7.63068L6.65484 3.97081L6.12742 9.19095L7.8149 8.13261L9.6249 13.1056L10.2514 12.8776Z" fill="currentColor"/>
    </svg>
  )
}
