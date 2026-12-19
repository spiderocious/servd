import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VideoOffFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#videoofffill__clip0_6117_26943)">
      <path d="M11.3332 12.2761L14.1282 15.0711L15.071 14.1283L1.87163 0.928955L0.928824 1.87177L1.7237 2.66664H1.33317C0.964984 2.66664 0.666504 2.96512 0.666504 3.3333V12.6666C0.666504 13.0348 0.964984 13.3333 1.33317 13.3333H10.6665C11.0347 13.3333 11.3332 13.0348 11.3332 12.6666V12.2761ZM10.6665 2.66664H5.47585L15.1387 12.3295C15.2535 12.2768 15.3332 12.161 15.3332 12.0264V3.97352C15.3332 3.90513 15.3121 3.8384 15.2729 3.78237C15.1674 3.63156 14.9595 3.59488 14.8087 3.70045L11.3332 6.1333V3.3333C11.3332 2.96512 11.0347 2.66664 10.6665 2.66664Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="videoofffill__clip0_6117_26943">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
