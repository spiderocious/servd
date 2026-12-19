import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ParenthesesFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.61528 14C3.40829 12.4428 2.6665 10.3287 2.6665 8C2.6665 5.67135 3.40829 3.55719 4.61528 2H5.95803C4.82321 3.59227 4.13317 5.69494 4.13317 8C4.13317 10.3051 4.82321 12.4077 5.95803 14H4.61528ZM11.3826 14H10.0398C11.1746 12.4077 11.8647 10.3051 11.8647 8C11.8647 5.69494 11.1746 3.59227 10.0398 2H11.3826C12.5896 3.55719 13.3314 5.67135 13.3314 8C13.3314 10.3287 12.5896 12.4428 11.3826 14Z" fill="currentColor"/>
    </svg>
  )
}
