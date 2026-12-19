import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileExcel2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.90588 1.91826L10.2864 0.721044C10.4686 0.69501 10.6374 0.821644 10.6635 1.00389C10.6657 1.0195 10.6668 1.03526 10.6668 1.05103V14.949C10.6668 15.1331 10.5176 15.2824 10.3335 15.2824C10.3177 15.2824 10.302 15.2812 10.2864 15.279L1.90588 14.0818C1.57745 14.0348 1.3335 13.7536 1.3335 13.4218V2.57822C1.3335 2.24646 1.57745 1.96518 1.90588 1.91826ZM11.3335 2.00002H14.0002C14.3684 2.00002 14.6668 2.2985 14.6668 2.66669V13.3334C14.6668 13.7016 14.3684 14 14.0002 14H11.3335V2.00002ZM6.80016 8.00004L8.66683 5.33336H7.06683L6.00016 6.85718L4.93349 5.33336H3.3335L5.20016 8.00004L3.3335 10.6667H4.93349L6.00016 9.14291L7.06683 10.6667H8.66683L6.80016 8.00004Z" fill="currentColor"/>
    </svg>
  )
}
