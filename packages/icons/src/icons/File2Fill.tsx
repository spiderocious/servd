import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function File2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 6.00004H6C6.36819 6.00004 6.66667 5.70156 6.66667 5.33337V1.33337H13.3345C13.7021 1.33337 14 1.63691 14 1.99457V14.0055C14 14.3707 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3674 2 13.995V6.00004ZM2 4.66671L5.33333 1.33549V4.66671H2Z" fill="currentColor"/>
    </svg>
  )
}
