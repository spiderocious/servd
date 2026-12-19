import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FahrenheitFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 8H12.6665V9.33333H7.99984V14H6.6665V5.33333C6.6665 3.86057 7.86044 2.66667 9.33317 2.66667H13.9998V4H9.33317C8.59677 4 7.99984 4.59695 7.99984 5.33333V8ZM2.99984 6.66667C1.71117 6.66667 0.666504 5.622 0.666504 4.33333C0.666504 3.04467 1.71117 2 2.99984 2C4.2885 2 5.33317 3.04467 5.33317 4.33333C5.33317 5.622 4.2885 6.66667 2.99984 6.66667ZM2.99984 5.33333C3.55212 5.33333 3.99984 4.88562 3.99984 4.33333C3.99984 3.78105 3.55212 3.33333 2.99984 3.33333C2.44755 3.33333 1.99984 3.78105 1.99984 4.33333C1.99984 4.88562 2.44755 5.33333 2.99984 5.33333Z" fill="currentColor"/>
    </svg>
  )
}
