import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatSmile3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666H1.3335L3.28612 12.714C2.07969 11.5075 1.3335 9.84085 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325ZM10.6668 8.66658H5.3335C5.3335 10.1393 6.5274 11.3333 8.00016 11.3333C9.4729 11.3333 10.6668 10.1393 10.6668 8.66658Z" fill="currentColor"/>
    </svg>
  )
}
