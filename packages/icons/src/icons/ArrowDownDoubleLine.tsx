import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowDownDoubleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99988 12.7762L12.1379 8.6381L11.1951 7.6953L7.99988 10.8906L4.80462 7.6953L3.86182 8.6381L7.99988 12.7762ZM7.99988 9.00957L12.1379 4.87152L11.1951 3.92871L7.99988 7.12397L4.80462 3.92871L3.86182 4.87152L7.99988 9.00957Z" fill="currentColor"/>
    </svg>
  )
}
