import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Progress7Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 7.99992C1.3335 11.6818 4.31826 14.6666 8.00016 14.6666C11.682 14.6666 14.6668 11.6818 14.6668 7.99992C14.6668 4.31802 11.682 1.33325 8.00016 1.33325C4.31826 1.33325 1.3335 4.31802 1.3335 7.99992ZM13.3335 7.99992C13.3335 10.9455 10.9457 13.3333 8.00016 13.3333C5.05464 13.3333 2.66683 10.9455 2.66683 7.99992C2.66683 5.0544 5.05464 2.66659 8.00016 2.66659C10.9457 2.66659 13.3335 5.0544 13.3335 7.99992ZM12.0002 7.99992C12.0002 10.2091 10.2093 11.9999 8.00016 11.9999C5.79102 11.9999 4.00016 10.2091 4.00016 7.99992C4.00016 6.89532 4.44788 5.89535 5.17174 5.17149L8.00016 7.99992V3.99992C10.2093 3.99992 12.0002 5.79078 12.0002 7.99992Z" fill="currentColor"/>
    </svg>
  )
}
