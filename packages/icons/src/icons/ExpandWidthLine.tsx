import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandWidthLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 12V4H2.66683V12H1.3335ZM6.3 4.70017L3.00016 8L6.29834 11.2982L7.24116 10.3554L5.55245 8.66667H10.4474L8.75736 10.3567L9.70016 11.2995L13.0002 7.99967L9.70036 4.69984L8.7575 5.64265L10.4482 7.33333H5.55245L7.24283 5.64298L6.3 4.70017ZM13.3335 4H14.6668V12H13.3335V4Z" fill="currentColor"/>
    </svg>
  )
}
