import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RadioButtonFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666ZM8.00016 10.6666C9.4729 10.6666 10.6668 9.47265 10.6668 7.99992C10.6668 6.52716 9.4729 5.33325 8.00016 5.33325C6.5274 5.33325 5.3335 6.52716 5.3335 7.99992C5.3335 9.47265 6.5274 10.6666 8.00016 10.6666Z" fill="currentColor"/>
    </svg>
  )
}
