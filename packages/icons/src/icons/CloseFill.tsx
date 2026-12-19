import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CloseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99996 7.05767L11.2998 3.75781L12.2426 4.70062L8.94276 8.00047L12.2426 11.3003L11.2998 12.2431L7.99996 8.94327L4.70014 12.2431L3.75732 11.3003L7.05716 8.00047L3.75732 4.70062L4.70014 3.75781L7.99996 7.05767Z" fill="currentColor"/>
    </svg>
  )
}
