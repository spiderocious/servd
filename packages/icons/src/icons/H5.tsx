import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function H5({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 5.33332V6.66666H11.7848L11.4752 8.42386C11.6958 8.36479 11.9276 8.33332 12.1668 8.33332C13.6396 8.33332 14.8335 9.52726 14.8335 11C14.8335 12.4727 13.6396 13.6667 12.1668 13.6667C10.949 13.6667 9.92196 12.8504 9.60276 11.7351L10.8849 11.3679C11.0446 11.9254 11.5581 12.3333 12.1668 12.3333C12.9032 12.3333 13.5002 11.7364 13.5002 11C13.5002 10.2636 12.9032 9.66666 12.1668 9.66666C11.7464 9.66666 11.3715 9.86119 11.1271 10.1652L9.92036 9.56259L10.6668 5.33332H14.6668ZM2.66683 2.66666V7.33332H7.3335V2.66666H8.66683V13.3333H7.3335V8.66666H2.66683V13.3333H1.3335V2.66666H2.66683Z" fill="currentColor"/>
    </svg>
  )
}
