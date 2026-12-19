import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ClipboardFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4 2.66671V5.33337H12V2.66671H13.3377C13.7035 2.66671 14 2.96334 14 3.32897V14.0044C14 14.3702 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3701 2 14.0044V3.32897C2 2.96321 2.29663 2.66671 2.66227 2.66671H4ZM5.33333 1.33337H10.6667V4.00004H5.33333V1.33337Z" fill="currentColor"/>
    </svg>
  )
}
