import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Upload2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 12.6668H13.3335V8.00016H14.6668V13.3335C14.6668 13.7017 14.3684 14.0002 14.0002 14.0002H2.00016C1.63198 14.0002 1.3335 13.7017 1.3335 13.3335V8.00016H2.66683V12.6668ZM9.3335 6.00016V10.0002H6.66683V6.00016H3.3335L8.00016 1.3335L12.6668 6.00016H9.3335Z" fill="currentColor"/>
    </svg>
  )
}
