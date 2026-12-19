import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Dice3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 2C2.59695 2 2 2.59695 2 3.33333V12.6667C2 13.4031 2.59695 14 3.33333 14H12.6667C13.4031 14 14 13.4031 14 12.6667V3.33333C14 2.59695 13.4031 2 12.6667 2H3.33333ZM5.66667 6.66667C5.11438 6.66667 4.66667 6.21895 4.66667 5.66667C4.66667 5.11438 5.11438 4.66667 5.66667 4.66667C6.21895 4.66667 6.66667 5.11438 6.66667 5.66667C6.66667 6.21895 6.21895 6.66667 5.66667 6.66667ZM10.3333 11.3333C9.78107 11.3333 9.33333 10.8856 9.33333 10.3333C9.33333 9.78107 9.78107 9.33333 10.3333 9.33333C10.8856 9.33333 11.3333 9.78107 11.3333 10.3333C11.3333 10.8856 10.8856 11.3333 10.3333 11.3333ZM9 8C9 8.55227 8.55227 9 8 9C7.44773 9 7 8.55227 7 8C7 7.44773 7.44773 7 8 7C8.55227 7 9 7.44773 9 8Z" fill="currentColor"/>
    </svg>
  )
}
