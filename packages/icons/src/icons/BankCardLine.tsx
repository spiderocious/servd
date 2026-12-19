import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BankCardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00309 1.99986H14.0031C14.3713 1.99986 14.6698 2.29834 14.6698 2.66653V13.3332C14.6698 13.7014 14.3713 13.9999 14.0031 13.9999H2.00309C1.63491 13.9999 1.33643 13.7014 1.33643 13.3332V2.66653C1.33643 2.29834 1.63491 1.99986 2.00309 1.99986ZM13.3364 7.3332H2.66976V12.6665H13.3364V7.3332ZM13.3364 5.99986V3.3332H2.66976V5.99986H13.3364ZM9.33644 9.99987H12.0031V11.3332H9.33644V9.99987Z" fill="currentColor"/>
    </svg>
  )
}
