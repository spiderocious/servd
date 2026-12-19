import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlbumFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33325C11.6802 1.33325 14.6668 4.31992 14.6668 7.99992C14.6668 11.6799 11.6802 14.6666 8.00016 14.6666C4.32016 14.6666 1.3335 11.6799 1.3335 7.99992C1.3335 4.31992 4.32016 1.33325 8.00016 1.33325ZM8.00016 10.6666C9.4757 10.6666 10.6668 9.47545 10.6668 7.99992C10.6668 6.52436 9.4757 5.33325 8.00016 5.33325C6.52461 5.33325 5.3335 6.52436 5.3335 7.99992C5.3335 9.47545 6.52461 10.6666 8.00016 10.6666ZM8.00016 7.33325C8.36683 7.33325 8.66683 7.63325 8.66683 7.99992C8.66683 8.36658 8.36683 8.66658 8.00016 8.66658C7.6335 8.66658 7.3335 8.36658 7.3335 7.99992C7.3335 7.63325 7.6335 7.33325 8.00016 7.33325Z" fill="currentColor"/>
    </svg>
  )
}
