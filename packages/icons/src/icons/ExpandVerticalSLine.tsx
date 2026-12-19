import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandVerticalSLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.2995 4.96634L7.99968 1.6665L4.7015 4.96468L5.6443 5.90749L7.33301 4.21879V11.7804L5.643 10.0904L4.7002 11.0332L8.00001 14.3332L11.2998 11.0334L10.357 10.0906L8.66634 11.7812V4.21879L10.3567 5.90914L11.2995 4.96634Z" fill="currentColor"/>
    </svg>
  )
}
