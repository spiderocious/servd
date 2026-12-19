import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GrokAiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#grokailine__clip0_6117_25683)">
      <path d="M10.5168 1.85221C8.1169 0.8635 5.24363 1.35565 3.2928 3.30729C2.0387 4.56303 1.35919 6.26998 1.34901 8C1.34396 8.85833 1.50366 9.72233 1.83968 10.5397C2.59655 12.3819 1.33248 14.0181 0.0825195 15.3333L4.15217 11.6933C3.23204 10.7349 2.6665 9.43347 2.6665 8C2.6665 5.05448 5.05432 2.66667 7.99984 2.66667C8.87804 2.66667 9.70664 2.87892 10.4372 3.25493L11.8716 2.5918C11.5106 2.33057 11.0477 2.04966 10.5168 1.85221ZM14.464 6.48893C13.8056 3.65447 14.4236 2.18283 15.9334 0.0664062L5.7264 10.3145L12.1326 5.87065C12.4224 5.65671 12.8364 5.74056 12.9744 6.07312C13.2061 6.67073 13.3332 7.32053 13.3332 8C13.3332 10.9455 10.9454 13.3333 7.99984 13.3333C7.13104 13.3333 6.31076 13.1256 5.58596 12.7571L3.46403 13.4297C4.55499 14.2085 6.55724 14.6667 7.99984 14.6667C11.6817 14.6667 14.6665 11.6819 14.6665 8C14.6638 7.491 14.5804 6.98373 14.464 6.48893Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="grokailine__clip0_6117_25683">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
