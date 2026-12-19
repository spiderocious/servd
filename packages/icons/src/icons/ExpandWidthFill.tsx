import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandWidthFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 4V12H2.66683V4H1.3335ZM6.3 4.70017L3.00016 8L6.29834 11.2982L6.299 8.66667H9.70023L9.70016 11.2995L13.0002 7.99967L9.70036 4.69984L9.7003 7.33333H6.29934L6.3 4.70017ZM13.3335 4H14.6668V12H13.3335V4Z" fill="currentColor"/>
    </svg>
  )
}
