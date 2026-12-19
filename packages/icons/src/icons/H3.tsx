import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function H3({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 5.33332L14.6658 6.66666L12.9958 8.58866C14.055 8.87892 14.8335 9.84852 14.8335 11C14.8335 12.3807 13.7142 13.5 12.3335 13.5C11.1162 13.5 10.102 12.6299 9.8791 11.4777L11.1882 11.2235C11.2924 11.7609 11.7656 12.1667 12.3335 12.1667C12.9778 12.1667 13.5002 11.6443 13.5002 11C13.5002 10.3557 12.9778 9.83332 12.3335 9.83332C12.1428 9.83332 11.9628 9.87906 11.8039 9.96019L10.933 8.92879L12.8991 6.66666H10.0002V5.33332H14.6668ZM2.66683 2.66666V7.33332H7.3335V2.66666H8.66683V13.3333H7.3335V8.66666H2.66683V13.3333H1.3335V2.66666H2.66683Z" fill="currentColor"/>
    </svg>
  )
}
