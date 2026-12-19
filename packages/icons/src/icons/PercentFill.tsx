import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PercentFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.6701 14.0018C10.3814 14.0018 9.33676 12.9571 9.33676 11.6685C9.33676 10.3798 10.3814 9.33513 11.6701 9.33513C12.9588 9.33513 14.0034 10.3798 14.0034 11.6685C14.0034 12.9571 12.9588 14.0018 11.6701 14.0018ZM4.33675 6.66846C3.04809 6.66846 2.00342 5.62382 2.00342 4.33516C2.00342 3.0465 3.04809 2.00183 4.33675 2.00183C5.62542 2.00183 6.6701 3.0465 6.6701 4.33516C6.6701 5.62382 5.62542 6.66846 4.33675 6.66846ZM12.7175 2.34498L13.6603 3.28778L3.28938 13.6587L2.34656 12.7159L12.7175 2.34498Z" fill="currentColor"/>
    </svg>
  )
}
