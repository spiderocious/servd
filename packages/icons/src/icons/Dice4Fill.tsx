import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Dice4Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 2C2.59695 2 2 2.59695 2 3.33333V12.6667C2 13.4031 2.59695 14 3.33333 14H12.6667C13.4031 14 14 13.4031 14 12.6667V3.33333C14 2.59695 13.4031 2 12.6667 2H3.33333ZM6 7C5.44771 7 5 6.55229 5 6C5 5.44771 5.44771 5 6 5C6.55229 5 7 5.44771 7 6C7 6.55229 6.55229 7 6 7ZM7 10C7 10.5523 6.55229 11 6 11C5.44771 11 5 10.5523 5 10C5 9.44773 5.44771 9 6 9C6.55229 9 7 9.44773 7 10ZM11 10C11 10.5523 10.5523 11 10 11C9.44773 11 9 10.5523 9 10C9 9.44773 9.44773 9 10 9C10.5523 9 11 9.44773 11 10ZM11 6C11 6.55229 10.5523 7 10 7C9.44773 7 9 6.55229 9 6C9 5.44771 9.44773 5 10 5C10.5523 5 11 5.44771 11 6Z" fill="currentColor"/>
    </svg>
  )
}
