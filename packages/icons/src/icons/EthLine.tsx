import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EthLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.43237 10.2028L7.99984 13.7331L10.5674 10.2028L7.99984 11.7828L5.43237 10.2028ZM11.4248 8.10953L7.99984 2.54405L4.57491 8.10953L7.99984 10.2172L11.4248 8.10953ZM2.6665 8.66667L7.99984 0L13.3332 8.66667L7.9999 16L2.6665 8.66667Z" fill="currentColor"/>
    </svg>
  )
}
