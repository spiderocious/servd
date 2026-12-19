import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PushpinLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.21804 1.12671L14.8749 6.78358L13.9321 7.72638L13.4607 7.25498L10.6322 10.0834L10.1608 12.4404L9.21804 13.3832L6.38961 10.5548L3.08979 13.8546L2.14697 12.9118L5.44681 9.61197L2.61838 6.78358L3.56119 5.84076L5.91821 5.36935L8.74664 2.54092L8.27524 2.06952L9.21804 1.12671ZM9.68944 3.48374L6.57556 6.59762L4.69431 6.97384L9.02771 11.3073L9.40397 9.42604L12.5179 6.31216L9.68944 3.48374Z" fill="currentColor"/>
    </svg>
  )
}
