import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AiGenerate2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#aigenerate2__clip0_6117_24492)">
      <path d="M13.6447 5.79585L13.8091 5.41873C14.1021 4.7463 14.6298 4.21093 15.2884 3.91804L15.7948 3.6928C16.0686 3.57101 16.0686 3.17253 15.7948 3.05074L15.3167 2.83808C14.6412 2.53766 14.104 1.98248 13.816 1.28721L13.6472 0.879677C13.5296 0.59565 13.1374 0.59565 13.0197 0.879677L12.8509 1.28721C12.563 1.98248 12.0258 2.53766 11.3503 2.83808L10.8722 3.05074C10.5984 3.17253 10.5984 3.57101 10.8722 3.6928L11.3786 3.91804C12.0372 4.21093 12.5649 4.7463 12.8579 5.41873L13.0222 5.79585C13.1426 6.07194 13.5244 6.07194 13.6447 5.79585ZM3.86678 10.6667H5.30282L5.70282 9.66666H7.63076L8.03076 10.6667H9.46676L7.33343 5.33332H6.00012L3.86678 10.6667ZM6.66678 7.25679L7.09743 8.33332H6.23616L6.66678 7.25679ZM10.0002 10.6667V5.33332H11.3335V10.6667H10.0002ZM2.00016 1.99999C1.63198 1.99999 1.3335 2.29847 1.3335 2.66666V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H14.0002C14.3684 14 14.6668 13.7015 14.6668 13.3333V7.33332H13.3335V12.6667H2.66683V3.33332H9.3335V1.99999H2.00016Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="aigenerate2__clip0_6117_24492">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
