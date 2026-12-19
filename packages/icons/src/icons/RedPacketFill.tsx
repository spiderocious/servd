import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RedPacketFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0034 3.96019C12.844 5.27383 11.2598 6.20377 9.4659 6.53517C9.18276 6.0187 8.63396 5.66854 8.00343 5.66854C7.3729 5.66854 6.8241 6.0187 6.54096 6.53517C4.747 6.20377 3.16286 5.27383 2.00342 3.96019V2.00187C2.00342 1.63368 2.3019 1.33521 2.67008 1.33521H13.3368C13.705 1.33521 14.0034 1.63368 14.0034 2.00187V3.96019ZM14.0034 5.81803V14.0019C14.0034 14.3701 13.705 14.6685 13.3368 14.6685H2.67008C2.3019 14.6685 2.00342 14.3701 2.00342 14.0019V5.81803C3.2435 6.8598 4.75854 7.58493 6.424 7.8688C6.64648 8.5276 7.26956 9.00187 8.00343 9.00187C8.7373 9.00187 9.36036 8.5276 9.58283 7.8688C11.2483 7.58493 12.7634 6.8598 14.0034 5.81803Z" fill="currentColor"/>
    </svg>
  )
}
