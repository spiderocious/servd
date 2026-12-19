import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CloudyLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.33317 3.99984C3.93994 3.99984 1.99984 5.93994 1.99984 8.33317C1.99984 10.7264 3.93994 12.6665 6.33317 12.6665H10.9998C12.6567 12.6665 13.9998 11.3234 13.9998 9.6665C13.9998 8.00964 12.6567 6.6665 10.9998 6.6665C10.781 6.6665 10.5676 6.68997 10.362 6.73444C9.72584 5.13246 8.16177 3.99984 6.33317 3.99984ZM10.9998 13.9998H6.33317C3.20356 13.9998 0.666504 11.4628 0.666504 8.33317C0.666504 5.20356 3.20356 2.6665 6.33317 2.6665C8.36204 2.6665 10.1419 3.73276 11.1429 5.33549C13.4699 5.41098 15.3332 7.32117 15.3332 9.6665C15.3332 12.0598 13.3931 13.9998 10.9998 13.9998Z" fill="currentColor"/>
    </svg>
  )
}
