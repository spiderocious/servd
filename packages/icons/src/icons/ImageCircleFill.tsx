import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ImageCircleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.051 9.71719L10.4717 7.13792C10.2114 6.87752 9.78923 6.87752 9.5289 7.13792L4.57694 12.0899C3.40931 11.1115 2.66683 9.64238 2.66683 7.99992C2.66683 5.0544 5.05464 2.66659 8.00016 2.66659C10.9457 2.66659 13.3335 5.0544 13.3335 7.99992C13.3335 8.60072 13.2342 9.17832 13.051 9.71719ZM8.00016 14.6666C11.682 14.6666 14.6668 11.6818 14.6668 7.99992C14.6668 4.31802 11.682 1.33325 8.00016 1.33325C4.31826 1.33325 1.3335 4.31802 1.3335 7.99992C1.3335 11.6818 4.31826 14.6666 8.00016 14.6666ZM7.3335 6.66658C7.3335 7.40299 6.73656 7.99992 6.00016 7.99992C5.26378 7.99992 4.66683 7.40299 4.66683 6.66658C4.66683 5.9302 5.26378 5.33325 6.00016 5.33325C6.73656 5.33325 7.3335 5.9302 7.3335 6.66658Z" fill="currentColor"/>
    </svg>
  )
}
