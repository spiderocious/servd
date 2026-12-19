import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Replay5Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992H2.66683C2.66683 10.9455 5.05464 13.3333 8.00016 13.3333C10.9457 13.3333 13.3335 10.9455 13.3335 7.99992C13.3335 5.0544 10.9457 2.66659 8.00016 2.66659C6.16698 2.66659 4.54981 3.59148 3.58984 5.00008L5.3335 4.99992V6.33325H1.3335V2.33325H2.66683L2.66676 3.99937C3.88306 2.38042 5.81932 1.33325 8.00016 1.33325ZM6.3335 5.66658H9.66683V6.66658H7.3335V7.49992H8.41683C9.19923 7.49992 9.8335 8.13418 9.8335 8.91658C9.8335 9.69899 9.19923 10.3333 8.41683 10.3333H6.3335V9.33325H8.41683C8.64696 9.33325 8.8335 9.14672 8.8335 8.91658C8.8335 8.68645 8.64696 8.49992 8.41683 8.49992H6.3335V5.66658Z" fill="currentColor"/>
    </svg>
  )
}
