import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.9298 8.00015L6.66683 5.15815V10.8421L10.9298 8.00015ZM12.9175 8.27748L5.85173 12.9879C5.69856 13.0901 5.4916 13.0487 5.38948 12.8955C5.35298 12.8407 5.3335 12.7764 5.3335 12.7106V3.28963C5.3335 3.10553 5.48274 2.9563 5.66683 2.9563C5.73264 2.9563 5.79698 2.97578 5.85173 3.01228L12.9175 7.72275C13.0706 7.82488 13.112 8.03188 13.0099 8.18501C12.9855 8.22161 12.9541 8.25308 12.9175 8.27748Z" fill="currentColor"/>
    </svg>
  )
}
