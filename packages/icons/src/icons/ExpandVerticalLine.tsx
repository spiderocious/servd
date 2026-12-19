import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandVerticalLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99969 0.333008L11.2995 3.63284L10.3567 4.57565L8.66636 2.88529V6.66634H7.33302V2.88529L5.64431 4.57399L4.7015 3.63119L7.99969 0.333008ZM7.33302 9.333V13.1136L5.64301 11.4235L4.7002 12.3664L8.00002 15.6663L11.2998 12.3665L10.357 11.4237L8.66636 13.1144V9.333H7.33302Z" fill="currentColor"/>
    </svg>
  )
}
