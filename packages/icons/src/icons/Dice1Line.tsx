import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Dice1Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 3.33333V12.6667H12.6667V3.33333H3.33333ZM2 3.33333C2 2.59695 2.59695 2 3.33333 2H12.6667C13.4031 2 14 2.59695 14 3.33333V12.6667C14 13.4031 13.4031 14 12.6667 14H3.33333C2.59695 14 2 13.4031 2 12.6667V3.33333ZM8 9.33333C8.7364 9.33333 9.33333 8.7364 9.33333 8C9.33333 7.2636 8.7364 6.66667 8 6.66667C7.2636 6.66667 6.66667 7.2636 6.66667 8C6.66667 8.7364 7.2636 9.33333 8 9.33333Z" fill="currentColor"/>
    </svg>
  )
}
