import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RepeatLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#repeatline__clip0_6117_26809)">
      <path d="M3.99984 2.66675H13.9998C14.368 2.66675 14.6665 2.96523 14.6665 3.33341V8.00008H13.3332V4.00008H3.99984V6.00008L0.666504 3.33341L3.99984 0.666748V2.66675ZM11.9998 13.3334H1.99984C1.63165 13.3334 1.33317 13.0349 1.33317 12.6667V8.00008H2.6665V12.0001H11.9998V10.0001L15.3332 12.6667L11.9998 15.3334V13.3334Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="repeatline__clip0_6117_26809">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
