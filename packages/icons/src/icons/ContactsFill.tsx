import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContactsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#contactsfill__clip0_6117_27491)">
      <path d="M1.3335 14.6665C1.3335 11.721 3.72131 9.33317 6.66683 9.33317C9.61236 9.33317 12.0002 11.721 12.0002 14.6665H1.3335ZM6.66683 8.6665C4.45683 8.6665 2.66683 6.8765 2.66683 4.6665C2.66683 2.4565 4.45683 0.666504 6.66683 0.666504C8.87683 0.666504 10.6668 2.4565 10.6668 4.6665C10.6668 6.8765 8.87683 8.6665 6.66683 8.6665ZM13.3335 11.3332H16.0002V12.6665H13.3335V11.3332ZM11.3335 7.99984H16.0002V9.33317H11.3335V7.99984ZM12.6668 4.6665H16.0002V5.99984H12.6668V4.6665Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="contactsfill__clip0_6117_27491">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
