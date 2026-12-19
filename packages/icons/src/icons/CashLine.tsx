import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CashLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00011 10.6667C9.47284 10.6667 10.6668 9.47274 10.6668 8C10.6668 6.52724 9.47284 5.33334 8.00011 5.33334C6.52733 5.33334 5.33342 6.52724 5.33342 8C5.33342 9.47274 6.52733 10.6667 8.00011 10.6667ZM14.0031 2.66862H2.00309C1.63491 2.66862 1.33643 2.9671 1.33643 3.33529V12.6686C1.33643 13.0368 1.63491 13.3353 2.00309 13.3353H14.0031C14.3713 13.3353 14.6698 13.0368 14.6698 12.6686V3.33529C14.6698 2.9671 14.3713 2.66862 14.0031 2.66862ZM2.66976 10.4309V5.56914C3.42027 5.34467 4.01208 4.75262 4.23621 4.00196H11.764C11.9887 4.75462 12.583 5.34784 13.3364 5.57094V10.4291C12.5818 10.6525 11.9866 11.2474 11.7628 12.0019H4.23737C4.01413 11.2495 3.42158 10.6557 2.66976 10.4309Z" fill="currentColor"/>
    </svg>
  )
}
