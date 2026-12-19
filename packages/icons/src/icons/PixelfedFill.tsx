import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PixelfedFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00067 1.33325C11.6825 1.33325 14.6673 4.31802 14.6673 7.99992C14.6673 11.6818 11.6825 14.6666 8.00067 14.6666C4.31875 14.6666 1.33398 11.6818 1.33398 7.99992C1.33398 4.31802 4.31875 1.33325 8.00067 1.33325ZM8.68813 5.39902H6.93893C6.28023 5.39902 5.74627 5.9165 5.74627 6.55486V11.0535L7.4762 9.40592H8.68813C9.82986 9.40592 10.7554 8.50892 10.7554 7.40245C10.7554 6.29599 9.82986 5.39902 8.68813 5.39902Z" fill="currentColor"/>
    </svg>
  )
}
