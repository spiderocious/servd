import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UploadCloudFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.6665 13.9876C2.42902 13.8173 0.666504 11.9479 0.666504 9.66683C0.666504 8.11456 1.4827 6.7529 2.70934 5.98763C3.04296 3.36283 5.28441 1.3335 7.99984 1.3335C10.7152 1.3335 12.9567 3.36283 13.2903 5.98763C14.517 6.7529 15.3332 8.11456 15.3332 9.66683C15.3332 11.9479 13.5706 13.8173 11.3332 13.9876V14.0002H4.6665V13.9876ZM8.6665 8.66683H10.6665L7.99984 5.3335L5.33317 8.66683H7.33317V11.3335H8.6665V8.66683Z" fill="currentColor"/>
    </svg>
  )
}
