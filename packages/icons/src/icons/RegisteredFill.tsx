import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RegisteredFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325ZM8.3335 4.66658H5.3335V11.3333H6.66683V9.33325H8.14483L9.59816 11.3333H11.2462L9.54623 8.99372C10.2182 8.58412 10.6668 7.84445 10.6668 6.99992C10.6668 5.75421 9.69063 4.7365 8.4615 4.67004L8.3335 4.66658ZM8.3335 5.99992C8.8533 5.99992 9.28043 6.39651 9.3289 6.90358L9.3335 6.99992L9.3289 7.09625C9.2835 7.57165 8.90523 7.94992 8.42983 7.99532L8.3335 7.99992H6.66683V5.99992H8.3335Z" fill="currentColor"/>
    </svg>
  )
}
