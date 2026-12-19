import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SeedlingFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6653 4.66667V6.33333C14.6653 8.7266 12.7253 10.6667 10.332 10.6667H8.66533V14H7.332V9.33333L7.3446 8.66713C7.5146 6.42942 9.38413 4.66667 11.6653 4.66667H14.6653ZM3.9987 2C6.06026 2 7.8096 3.33679 8.4272 5.19084C7.4278 6.04079 6.76773 7.2762 6.67626 8.66693L5.9987 8.66667C3.42136 8.66667 1.33203 6.57733 1.33203 4V2H3.9987Z" fill="currentColor"/>
    </svg>
  )
}
