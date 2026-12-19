import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VoiceprintFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33317 4.66658H4.6665V11.3333H3.33317V4.66658ZM0.666504 6.66658H1.99984V9.33325H0.666504V6.66658ZM5.99984 1.33325H7.33317V13.3333H5.99984V1.33325ZM8.6665 2.66659H9.99984V14.6666H8.6665V2.66659ZM11.3332 4.66658H12.6665V11.3333H11.3332V4.66658ZM13.9998 6.66658H15.3332V9.33325H13.9998V6.66658Z" fill="currentColor"/>
    </svg>
  )
}
