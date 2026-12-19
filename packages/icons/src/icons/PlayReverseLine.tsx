import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayReverseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.07022 8.00015L9.33317 5.15815V10.8421L5.07022 8.00015ZM3.08255 8.27748L10.1483 12.9879C10.3014 13.0901 10.5084 13.0487 10.6106 12.8955C10.647 12.8407 10.6665 12.7764 10.6665 12.7106V3.28963C10.6665 3.10553 10.5173 2.9563 10.3332 2.9563C10.2674 2.9563 10.203 2.97578 10.1483 3.01228L3.08255 7.72275C2.92938 7.82488 2.88798 8.03188 2.9901 8.18501C3.01451 8.22161 3.04593 8.25308 3.08255 8.27748Z" fill="currentColor"/>
    </svg>
  )
}
