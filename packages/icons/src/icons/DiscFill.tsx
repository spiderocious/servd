import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DiscFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 6.11372C8.4583 6.04002 8.2339 5.99992 8.00016 5.99992C6.89556 5.99992 6.00016 6.89532 6.00016 7.99992C6.00016 9.10452 6.89556 9.99992 8.00016 9.99992C9.10476 9.99992 10.0002 9.10452 10.0002 7.99992V1.63845C12.7049 2.48797 14.6668 5.01482 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C8.22516 1.33325 8.44756 1.3444 8.66683 1.36617V6.11372Z" fill="currentColor"/>
    </svg>
  )
}
