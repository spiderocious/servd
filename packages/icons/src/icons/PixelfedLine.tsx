import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PixelfedLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00067 1.33325C11.6825 1.33325 14.6673 4.31802 14.6673 7.99992C14.6673 11.6818 11.6825 14.6666 8.00067 14.6666C4.31875 14.6666 1.33398 11.6818 1.33398 7.99992C1.33398 4.31802 4.31875 1.33325 8.00067 1.33325ZM8.00067 2.66659C5.05513 2.66659 2.66732 5.0544 2.66732 7.99992C2.66732 10.9455 5.05513 13.3333 8.00067 13.3333C10.9462 13.3333 13.334 10.9455 13.334 7.99992C13.334 5.0544 10.9462 2.66659 8.00067 2.66659ZM8.68813 5.39902C9.82986 5.39902 10.7554 6.29599 10.7554 7.40245C10.7554 8.50892 9.82986 9.40592 8.68813 9.40592H7.4762L5.74627 11.0535V6.55486C5.74627 5.9165 6.28023 5.39902 6.93893 5.39902H8.68813Z" fill="currentColor"/>
    </svg>
  )
}
