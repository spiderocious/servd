import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SpeedLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 8.88901L1.85173 12.9879C1.69856 13.0901 1.4916 13.0487 1.38948 12.8955C1.35298 12.8407 1.3335 12.7764 1.3335 12.7106V3.28963C1.3335 3.10553 1.48274 2.9563 1.66683 2.9563C1.73264 2.9563 1.79698 2.97578 1.85173 3.01228L8.00016 7.11121V3.28963C8.00016 3.10553 8.14943 2.9563 8.3335 2.9563C8.3993 2.9563 8.46363 2.97578 8.51843 3.01228L15.5842 7.72275C15.7373 7.82488 15.7787 8.03188 15.6766 8.18501C15.6522 8.22161 15.6208 8.25308 15.5842 8.27748L8.51843 12.9879C8.36523 13.0901 8.1583 13.0487 8.05616 12.8955C8.01963 12.8407 8.00016 12.7764 8.00016 12.7106V8.88901ZM6.92976 8.00015L2.66683 5.15815V10.8421L6.92976 8.00015ZM9.3335 5.15815V10.8421L13.5964 8.00015L9.3335 5.15815Z" fill="currentColor"/>
    </svg>
  )
}
