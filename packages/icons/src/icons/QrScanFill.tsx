import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QrScanFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 10V13.3377C14.0002 13.7035 13.7036 14 13.3379 14H2.66243C2.29667 14 2.00016 13.7034 2.00016 13.3377V10H14.0002ZM1.3335 7.33333H14.6668V8.66667H1.3335V7.33333ZM14.0002 6H2.00016V2.66227C2.00016 2.29651 2.2968 2 2.66243 2H13.3379C13.7036 2 14.0002 2.29663 14.0002 2.66227V6Z" fill="currentColor"/>
    </svg>
  )
}
