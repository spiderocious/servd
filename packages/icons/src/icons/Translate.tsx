import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Translate({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.3335 10V11.3333C3.3335 12.0363 3.87742 12.6121 4.56732 12.663L4.66683 12.6667H6.66683V14H4.66683C3.19407 14 2.00016 12.8061 2.00016 11.3333V10H3.3335ZM12.0002 6.66666L14.9335 14H13.4968L12.6962 12H9.9695L9.17016 14H7.73416L10.6668 6.66666H12.0002ZM11.3335 8.59013L10.5022 10.6667H12.1635L11.3335 8.59013ZM5.3335 1.33333V2.66666H8.00016V7.33333H5.3335V9.33333H4.00016V7.33333H1.3335V2.66666H4.00016V1.33333H5.3335ZM11.3335 1.99999C12.8062 1.99999 14.0002 3.1939 14.0002 4.66666V6H12.6668V4.66666C12.6668 3.93028 12.0699 3.33333 11.3335 3.33333H9.3335V1.99999H11.3335ZM4.00016 3.99999H2.66683V6H4.00016V3.99999ZM6.66683 3.99999H5.3335V6H6.66683V3.99999Z" fill="currentColor"/>
    </svg>
  )
}
