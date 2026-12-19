import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ImageAddLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#imageaddline__clip0_6117_26577)">
      <path d="M14.0002 10V12H16.0002V13.3333H14.0002V15.3333H12.6668V13.3333H10.6668V12H12.6668V10H14.0002ZM14.0056 2C14.3708 2 14.6668 2.29663 14.6668 2.66227V8.66667H13.3335V3.33333H2.66683V12.666L9.3335 6L11.3335 8V9.886L9.3335 7.8856L4.5515 12.6667H9.3335V14H1.9947C1.62953 14 1.3335 13.7034 1.3335 13.3377V2.66227C1.3335 2.29651 1.63704 2 1.9947 2H14.0056ZM5.3335 4.66667C6.06988 4.66667 6.66683 5.26362 6.66683 6C6.66683 6.7364 6.06988 7.33333 5.3335 7.33333C4.59712 7.33333 4.00016 6.7364 4.00016 6C4.00016 5.26362 4.59712 4.66667 5.3335 4.66667Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="imageaddline__clip0_6117_26577">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
