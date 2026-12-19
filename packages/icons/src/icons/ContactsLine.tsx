import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContactsLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#contactsline__clip0_6117_27493)">
      <path d="M12.6668 4.6665H16.0002V5.99984H12.6668V4.6665ZM11.3335 7.99984H16.0002V9.33317H11.3335V7.99984ZM13.3335 11.3332H16.0002V12.6665H13.3335V11.3332ZM1.3335 14.6665C1.3335 11.721 3.72131 9.33317 6.66683 9.33317C9.61236 9.33317 12.0002 11.721 12.0002 14.6665H10.6668C10.6668 12.4574 8.87596 10.6665 6.66683 10.6665C4.45769 10.6665 2.66683 12.4574 2.66683 14.6665H1.3335ZM6.66683 8.6665C4.45683 8.6665 2.66683 6.8765 2.66683 4.6665C2.66683 2.4565 4.45683 0.666504 6.66683 0.666504C8.87683 0.666504 10.6668 2.4565 10.6668 4.6665C10.6668 6.8765 8.87683 8.6665 6.66683 8.6665ZM6.66683 7.33317C8.14016 7.33317 9.3335 6.13984 9.3335 4.6665C9.3335 3.19317 8.14016 1.99984 6.66683 1.99984C5.1935 1.99984 4.00016 3.19317 4.00016 4.6665C4.00016 6.13984 5.1935 7.33317 6.66683 7.33317Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="contactsline__clip0_6117_27493">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
