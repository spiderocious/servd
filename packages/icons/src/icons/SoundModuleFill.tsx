import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SoundModuleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.9998 12V14H12.6665V12H11.3332V10H15.3332V12H13.9998ZM3.33317 12V14H1.99984V12H0.666504V10H4.6665V12H3.33317ZM7.33317 4V2H8.6665V4H9.99984V6H5.99984V4H7.33317ZM7.33317 7.33333H8.6665V14H7.33317V7.33333ZM1.99984 8.66667V2H3.33317V8.66667H1.99984ZM12.6665 8.66667V2H13.9998V8.66667H12.6665Z" fill="currentColor"/>
    </svg>
  )
}
