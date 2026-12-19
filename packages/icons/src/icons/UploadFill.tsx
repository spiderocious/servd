import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UploadFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 12.6668H14V14.0002H2V12.6668ZM8.66667 6.66683V12.0002H7.33333V6.66683H2.66667L8 1.3335L13.3333 6.66683H8.66667Z" fill="currentColor"/>
    </svg>
  )
}
