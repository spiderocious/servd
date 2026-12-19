import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VideoOffLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#videooffline__clip0_6117_26945)">
      <path d="M11.3332 12.2761L14.1282 15.0711L15.071 14.1283L1.87163 0.928955L0.928824 1.87177L1.7237 2.66664H1.33317C0.964984 2.66664 0.666504 2.96512 0.666504 3.3333V12.6666C0.666504 13.0348 0.964984 13.3333 1.33317 13.3333H10.6665C11.0347 13.3333 11.3332 13.0348 11.3332 12.6666V12.2761ZM9.99984 10.9428V12H1.99984V3.99997H3.05703L9.99984 10.9428ZM15.3332 12.0264C15.3332 12.1678 15.2498 12.2784 15.1387 12.3295L13.9998 11.1906V5.89418L11.3332 7.76083V8.52396L9.99984 7.19063V3.99997H6.80917L5.47585 2.66664H10.6665C11.0347 2.66664 11.3332 2.96512 11.3332 3.3333V6.1333L14.8087 3.70045C15.0296 3.5458 15.3332 3.70385 15.3332 3.97352V12.0264Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="videooffline__clip0_6117_26945">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
