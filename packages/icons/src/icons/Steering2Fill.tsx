import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Steering2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325ZM5.3335 8.66658L2.70817 8.66725C3.00926 11.0794 4.92125 12.9912 7.3335 13.292V10.6666C6.22893 10.6666 5.3335 9.77118 5.3335 8.66658ZM13.2922 8.66725L10.6668 8.66658C10.6668 9.77118 9.77143 10.6666 8.66683 10.6666L8.6675 13.2919C11.0794 12.9909 12.9911 11.0792 13.2922 8.66725ZM8.00016 2.66659C5.28041 2.66659 3.03614 4.70239 2.70809 7.33325H5.3335C5.3335 6.96505 5.63198 6.66658 6.00016 6.66658H10.0002C10.3684 6.66658 10.6668 6.96505 10.6668 7.33325H13.2922C12.9642 4.70239 10.7199 2.66659 8.00016 2.66659Z" fill="currentColor"/>
    </svg>
  )
}
