import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandVerticalFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99969 0.333008L11.2995 3.63284L8.66636 3.63218V6.66634H7.33302V3.63185L4.7015 3.63119L7.99969 0.333008ZM7.33302 9.333V12.3664H4.7002L8.00002 15.6663L11.2998 12.3665L8.66636 12.3665V9.333H7.33302Z" fill="currentColor"/>
    </svg>
  )
}
