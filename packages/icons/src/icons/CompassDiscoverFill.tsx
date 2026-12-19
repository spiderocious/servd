import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CompassDiscoverFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66667 14.6666C4.98477 14.6666 2 11.6818 2 7.99992C2 4.31802 4.98477 1.33325 8.66667 1.33325C12.3485 1.33325 15.3333 4.31802 15.3333 7.99992C15.3333 11.6818 12.3485 14.6666 8.66667 14.6666ZM5.33333 7.66658L8 8.66658L9 11.3347L11.3333 5.33325L5.33333 7.66658Z" fill="currentColor"/>
    </svg>
  )
}
