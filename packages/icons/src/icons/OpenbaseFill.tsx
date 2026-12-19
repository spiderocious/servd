import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function OpenbaseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99991 1.84009L14.666 3.99741L14.0666 10.3094L7.99991 14.8824L1.93325 10.3067L1.34033 4.00009L7.99991 1.84009ZM7.99991 2.39031L2.12583 4.29009L7.99991 13.8622L13.8704 4.29009L7.99991 2.39031Z" fill="currentColor"/>
    </svg>
  )
}
