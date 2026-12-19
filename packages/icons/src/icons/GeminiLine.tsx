import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GeminiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#geminiline__clip0_6117_25655)">
      <path d="M7.4161 0.727295H8.58337L8.61777 1.29687C8.81497 4.56717 11.4327 7.18487 14.7029 7.38213L15.2725 7.41647V8.5838L14.7029 8.61813C11.4327 8.8154 8.81497 11.4332 8.61777 14.7034L8.58337 15.273H7.4161L7.3817 14.7034C7.1845 11.4332 4.56674 8.8154 1.29662 8.61813L0.727051 8.5838V7.41647L1.29662 7.38213C4.56674 7.18487 7.1845 4.56717 7.3817 1.29687L7.4161 0.727295ZM7.99977 3.90016C7.21984 5.74365 5.74325 7.22027 3.89981 8.00013C5.74325 8.78007 7.21984 10.2567 7.99977 12.1001C8.77964 10.2567 10.2562 8.78007 12.0997 8.00013C10.2562 7.22027 8.77964 5.74365 7.99977 3.90016Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="geminiline__clip0_6117_25655">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
