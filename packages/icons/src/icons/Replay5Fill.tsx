import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Replay5Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 7.99992C14.6668 4.31802 11.682 1.33325 8.00016 1.33325C5.98956 1.33325 4.18684 2.22331 2.96454 3.6309L1.3335 1.99992V5.99992H5.3335L3.91011 4.57687C4.88845 3.40914 6.35759 2.66659 8.00016 2.66659C10.9457 2.66659 13.3335 5.0544 13.3335 7.99992C13.3335 10.9455 10.9457 13.3333 8.00016 13.3333C5.05464 13.3333 2.66683 10.9455 2.66683 7.99992H1.3335C1.3335 11.6818 4.31826 14.6666 8.00016 14.6666C11.682 14.6666 14.6668 11.6818 14.6668 7.99992ZM9.66683 6.66658V5.66658H6.3335V8.49992H8.41683C8.64696 8.49992 8.8335 8.68645 8.8335 8.91658C8.8335 9.14672 8.64696 9.33325 8.41683 9.33325H6.3335V10.3333H8.41683C9.19923 10.3333 9.8335 9.69899 9.8335 8.91658C9.8335 8.13418 9.19923 7.49992 8.41683 7.49992H7.3335V6.66658H9.66683Z" fill="currentColor"/>
    </svg>
  )
}
