import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CloudyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.99984 13.9902C3.02538 13.8176 0.666504 11.3509 0.666504 8.33317C0.666504 5.20356 3.20356 2.6665 6.33317 2.6665C8.36204 2.6665 10.1419 3.73276 11.1429 5.33549C13.4699 5.41098 15.3332 7.32117 15.3332 9.6665C15.3332 11.9476 13.5706 13.817 11.3332 13.9872V13.9998H5.99984V13.9902Z" fill="currentColor"/>
    </svg>
  )
}
