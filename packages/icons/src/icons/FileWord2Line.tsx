import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileWord2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 12.6667H13.3335V3.33336H11.3335V2.00002H14.0002C14.3684 2.00002 14.6668 2.2985 14.6668 2.66669V13.3334C14.6668 13.7016 14.3684 14 14.0002 14H11.3335V12.6667ZM1.90588 1.91826L10.2864 0.721044C10.4686 0.69501 10.6374 0.821644 10.6635 1.00389C10.6657 1.0195 10.6668 1.03526 10.6668 1.05103V14.949C10.6668 15.1331 10.5176 15.2824 10.3335 15.2824C10.3177 15.2824 10.302 15.2812 10.2864 15.279L1.90588 14.0818C1.57745 14.0348 1.3335 13.7536 1.3335 13.4218V2.57822C1.3335 2.24646 1.57745 1.96518 1.90588 1.91826ZM2.66683 3.15642V12.8436L9.3335 13.796V2.20404L2.66683 3.15642ZM7.3335 5.33336H8.66683V10.6667H7.3335L6.00016 9.33338L4.66683 10.6667H3.3335V5.33336H4.66683L4.67405 8.66671L6.00016 7.33338L7.3335 8.65938V5.33336Z" fill="currentColor"/>
    </svg>
  )
}
