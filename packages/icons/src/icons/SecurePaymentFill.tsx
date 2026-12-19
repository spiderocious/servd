import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SecurePaymentFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33676 1.33334L12.2023 2.85382C12.4806 2.94079 12.6701 3.19855 12.6701 3.49014V4.66668H14.0034C14.3716 4.66668 14.6701 4.96516 14.6701 5.33334V6.66668H6.00342V5.33334C6.00342 4.96516 6.3019 4.66668 6.6701 4.66668H11.3368V3.98001L7.33676 2.72934L3.33675 3.98001V8.91628C3.33675 9.74621 3.72287 10.5256 4.37569 11.0285L4.50119 11.1195L7.33676 13.0527L9.8581 11.3333H6.6701C6.3019 11.3333 6.00342 11.0349 6.00342 10.6667V8.00001H14.6701V10.6667C14.6701 11.0349 14.3716 11.3333 14.0034 11.3333L11.8567 11.3341C11.599 11.6739 11.2852 11.9745 10.9234 12.2212L7.33676 14.6667L3.75007 12.2212C2.65725 11.4761 2.00342 10.2389 2.00342 8.91628V3.49014C2.00342 3.19855 2.19292 2.94079 2.47124 2.85382L7.33676 1.33334Z" fill="currentColor"/>
    </svg>
  )
}
