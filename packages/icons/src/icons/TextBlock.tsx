import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TextBlock({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M0.666504 1.33333V3.33333H1.99984V2.66666H3.33317V6H2.33317V7.33333H5.6665V6H4.6665V2.66666H5.99984V3.33333H7.33317V1.33333H0.666504ZM13.9998 1.99999H9.33317V3.33333H13.3332V12.6667H2.6665V9.33333H1.33317V13.3333C1.33317 13.7015 1.63165 14 1.99984 14H13.9998C14.368 14 14.6665 13.7015 14.6665 13.3333V2.66666C14.6665 2.29847 14.368 1.99999 13.9998 1.99999Z" fill="currentColor"/>
    </svg>
  )
}
