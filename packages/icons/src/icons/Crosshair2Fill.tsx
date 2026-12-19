import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Crosshair2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#crosshair2fill__clip0_6117_23025)">
      <path d="M7.33317 3.38067C5.28938 3.67301 3.67277 5.28962 3.38043 7.33342H4.6665V8.66675H3.38043C3.67277 10.7105 5.28938 12.3271 7.33317 12.6195V11.3334H8.6665V12.6195C10.7103 12.3271 12.3269 10.7105 12.6192 8.66675H11.3332V7.33342H12.6192C12.3269 5.28962 10.7103 3.67301 8.6665 3.38067V4.66675H7.33317V3.38067ZM2.03646 7.33342C2.34389 4.55233 4.55209 2.34413 7.33317 2.0367V0.666748H8.6665V2.0367C11.4476 2.34413 13.6558 4.55233 13.9632 7.33342H15.3332V8.66675H13.9632C13.6558 11.4478 11.4476 13.656 8.6665 13.9635V15.3334H7.33317V13.9635C4.55209 13.656 2.34389 11.4478 2.03646 8.66675H0.666504V7.33342H2.03646ZM9.99984 8.00008C9.99984 9.10468 9.10444 10.0001 7.99984 10.0001C6.89524 10.0001 5.99984 9.10468 5.99984 8.00008C5.99984 6.89548 6.89524 6.00008 7.99984 6.00008C9.10444 6.00008 9.99984 6.89548 9.99984 8.00008Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="crosshair2fill__clip0_6117_23025">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
