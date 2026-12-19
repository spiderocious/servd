import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Compass3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666ZM11.0002 4.99992L6.66683 6.66658L5.00016 10.9999L9.3335 9.33325L11.0002 4.99992ZM8.00016 8.66658C7.63196 8.66658 7.3335 8.36812 7.3335 7.99992C7.3335 7.63172 7.63196 7.33325 8.00016 7.33325C8.36836 7.33325 8.66683 7.63172 8.66683 7.99992C8.66683 8.36812 8.36836 8.66658 8.00016 8.66658Z" fill="currentColor"/>
    </svg>
  )
}
