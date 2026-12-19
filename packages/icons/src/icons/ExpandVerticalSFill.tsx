import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandVerticalSFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.2995 4.96634L7.99966 1.6665L4.7015 4.96468L7.33299 4.96534V11.0332H4.7002L7.99999 14.3332L11.2999 11.0334L8.66632 11.0333V4.96568L11.2995 4.96634Z" fill="currentColor"/>
    </svg>
  )
}
