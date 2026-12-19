import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UploadLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 12.6668H14V14.0002H2V12.6668ZM8.66667 3.88578V11.3335H7.33333V3.88578L3.28595 7.93316L2.34315 6.99036L8 1.3335L13.6569 6.99036L12.7141 7.93316L8.66667 3.88578Z" fill="currentColor"/>
    </svg>
  )
}
