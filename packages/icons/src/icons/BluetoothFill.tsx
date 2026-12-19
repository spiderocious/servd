import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BluetoothFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.54123 8.00004L12.4367 10.8954L8.66543 14.6667H7.33209V10.2092L4.42279 13.1185L3.47998 12.1757L7.33209 8.32357V7.67651L3.47998 3.8244L4.42279 2.88159L7.33209 5.7909V1.33337H8.66543L12.4367 5.10461L9.54123 8.00004ZM8.66543 9.00984V12.7811L10.551 10.8954L8.66543 9.00984ZM8.66543 6.99024L10.551 5.10461L8.66543 3.21899V6.99024Z" fill="currentColor"/>
    </svg>
  )
}
