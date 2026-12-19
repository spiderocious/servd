import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function OpenbaseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 2L1.3335 3.99733L2.00016 10.3067L8.00016 15L14.0002 10.3067L14.6668 3.99733L8.00016 2ZM13.2246 4.95715L8.00016 13.3072L2.77567 4.95715L8.00016 3.39189L13.2246 4.95715Z" fill="currentColor"/>
    </svg>
  )
}
