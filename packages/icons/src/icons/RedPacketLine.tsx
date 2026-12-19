import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RedPacketLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.45216 6.51068C10.6891 6.23658 11.7968 5.61887 12.6701 4.76283V2.66854H3.33675V4.76283C4.20998 5.61887 5.31771 6.23658 6.55466 6.51068C6.84156 6.00766 7.3829 5.66854 8.00343 5.66854C8.62396 5.66854 9.1653 6.00766 9.45216 6.51068ZM9.5909 7.8444C9.3757 8.5158 8.7463 9.00187 8.00343 9.00187C7.2605 9.00187 6.63115 8.5158 6.41596 7.8444C5.28498 7.61667 4.24032 7.15047 3.33675 6.50047V13.3352H12.6701V6.50047C11.7665 7.15047 10.7218 7.61667 9.5909 7.8444ZM2.67008 1.33521H13.3368C13.705 1.33521 14.0034 1.63368 14.0034 2.00187V14.0019C14.0034 14.3701 13.705 14.6685 13.3368 14.6685H2.67008C2.3019 14.6685 2.00342 14.3701 2.00342 14.0019V2.00187C2.00342 1.63368 2.3019 1.33521 2.67008 1.33521Z" fill="currentColor"/>
    </svg>
  )
}
