import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Coupon2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.33643 6.3332V2.66653C1.33643 2.29834 1.63491 1.99986 2.00309 1.99986H14.0031C14.3713 1.99986 14.6698 2.29834 14.6698 2.66653V6.3332C13.7493 6.3332 13.0031 7.0794 13.0031 7.99987C13.0031 8.92034 13.7493 9.66654 14.6698 9.66654V13.3332C14.6698 13.7014 14.3713 13.9999 14.0031 13.9999H2.00309C1.63491 13.9999 1.33643 13.7014 1.33643 13.3332V9.66654C2.2569 9.66654 3.00309 8.92034 3.00309 7.99987C3.00309 7.0794 2.2569 6.3332 1.33643 6.3332ZM9.33644 3.3332H2.66976V5.3117C3.65757 5.8026 4.33643 6.82194 4.33643 7.99987C4.33643 9.17774 3.65757 10.1971 2.66976 10.688V12.6665H9.33644V3.3332ZM10.6698 3.3332V12.6665H13.3364V10.688C12.3486 10.1971 11.6698 9.17774 11.6698 7.99987C11.6698 6.82194 12.3486 5.8026 13.3364 5.3117V3.3332H10.6698Z" fill="currentColor"/>
    </svg>
  )
}
