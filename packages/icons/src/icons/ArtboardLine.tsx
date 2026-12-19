import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArtboardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.72386 11.3333H2V10H14V11.3333H10.2761L12.4379 13.4951L11.4951 14.4379L8.66667 11.6095V13.3333H7.33333V11.6095L4.50491 14.4379L3.5621 13.4951L5.72386 11.3333ZM3.33333 2H12.6667C13.0349 2 13.3333 2.29848 13.3333 2.66667V9.33333H2.66667V2.66667C2.66667 2.29848 2.96515 2 3.33333 2ZM4 3.33333V8H12V3.33333H4Z" fill="currentColor"/>
    </svg>
  )
}
