import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailAddLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#mailaddline__clip0_6117_22449)">
      <path d="M14.6668 8.66667H13.3335V4.82528L8.04803 9.55867L2.66683 4.81063V12.6667H9.3335V14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V8.66667ZM3.0078 3.33333L8.04143 7.77467L13.0008 3.33333H3.0078ZM14.0002 12H16.0002V13.3333H14.0002V15.3333H12.6668V13.3333H10.6668V12H12.6668V10H14.0002V12Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="mailaddline__clip0_6117_22449">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
