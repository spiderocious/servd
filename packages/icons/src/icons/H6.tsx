import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function H6({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0648 5.33332L12.3328 8.33332C13.8062 8.33332 15.0002 9.52726 15.0002 11C15.0002 12.4727 13.8062 13.6667 12.3335 13.6667C10.8608 13.6667 9.66683 12.4727 9.66683 11C9.66683 10.5091 9.7995 10.0491 10.0309 9.65406L12.5255 5.33332H14.0648ZM2.66683 2.66666V7.33332H7.3335V2.66666H8.66683V13.3333H7.3335V8.66666H2.66683V13.3333H1.3335V2.66666H2.66683ZM12.3335 9.66666C11.5971 9.66666 11.0002 10.2636 11.0002 11C11.0002 11.7364 11.5971 12.3333 12.3335 12.3333C13.0699 12.3333 13.6668 11.7364 13.6668 11C13.6668 10.2636 13.0699 9.66666 12.3335 9.66666Z" fill="currentColor"/>
    </svg>
  )
}
