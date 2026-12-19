import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShiningLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#shiningline__clip0_6117_27822)">
      <path d="M0.666504 7.33317C4.3484 7.33317 7.33317 4.3484 7.33317 0.666504H8.6665C8.6665 4.3484 11.6513 7.33317 15.3332 7.33317V8.6665C11.6513 8.6665 8.6665 11.6513 8.6665 15.3332H7.33317C7.33317 11.6513 4.3484 8.6665 0.666504 8.6665V7.33317ZM3.86878 7.99984C5.71247 8.80604 7.19364 10.2872 7.99984 12.1309C8.80604 10.2872 10.2872 8.80604 12.1309 7.99984C10.2872 7.19364 8.80604 5.71247 7.99984 3.86878C7.19364 5.71247 5.71247 7.19364 3.86878 7.99984Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="shiningline__clip0_6117_27822">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
