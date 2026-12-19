import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ClipboardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66667 2.66671V1.33337H11.3333V2.66671H13.3377C13.7035 2.66671 14 2.96334 14 3.32897V14.0044C14 14.3702 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3701 2 14.0044V3.32897C2 2.96321 2.29663 2.66671 2.66227 2.66671H4.66667ZM4.66667 4.00004H3.33333V13.3334H12.6667V4.00004H11.3333V5.33337H4.66667V4.00004ZM6 2.66671V4.00004H10V2.66671H6Z" fill="currentColor"/>
    </svg>
  )
}
