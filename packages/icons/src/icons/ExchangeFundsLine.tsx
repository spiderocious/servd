import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExchangeFundsLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.919 10.0705C13.9504 7.62807 13.0247 4.74288 10.6693 3.38301C8.96724 2.40031 6.94864 2.46244 5.35619 3.37041L4.69461 2.21253C6.68517 1.0776 9.20837 0.999939 11.336 2.22831C14.3298 3.95676 15.4758 7.65654 14.081 10.7413L14.9755 11.2578L12.1988 12.7339L12.0888 9.59114L12.919 10.0705ZM3.08625 5.93313C2.05493 8.37554 2.98061 11.2607 5.33598 12.6206C7.03804 13.6033 9.05657 13.5412 10.649 12.6333L11.3106 13.7911C9.32004 14.926 6.79691 15.0037 4.66931 13.7753C1.67555 12.0469 0.529548 8.34707 1.92432 5.26229L1.02979 4.74583L3.8065 3.26976L3.91654 6.41249L3.08625 5.93313ZM8.94544 9.88741L7.05984 8.00181L5.17422 9.88741L4.23141 8.94461L7.05984 6.11619L8.94544 8.00181L10.8311 6.11619L11.7739 7.05901L8.94544 9.88741Z" fill="currentColor"/>
    </svg>
  )
}
