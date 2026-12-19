import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VipDiamondLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.25156 2.00183H12.7544C12.9677 2.00183 13.1681 2.10388 13.2936 2.27638L15.8421 5.78064C15.9356 5.90923 15.9253 6.08596 15.8175 6.20279L8.2479 14.4031C8.12304 14.5384 7.91217 14.5469 7.7769 14.422C7.77257 14.418 5.24308 11.6783 0.188499 6.20279C0.0806547 6.08596 0.0703374 5.90923 0.163855 5.78064L2.71241 2.27638C2.83786 2.10388 3.03828 2.00183 3.25156 2.00183ZM3.59105 3.33516L1.72476 5.90132L8.00297 12.7027L14.2812 5.90132L12.4149 3.33516H3.59105Z" fill="currentColor"/>
    </svg>
  )
}
