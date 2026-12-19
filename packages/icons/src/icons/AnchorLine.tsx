import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AnchorLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.36642 7.33325H4.66683V8.66658H2.70809C3.00892 11.0791 4.92102 12.9912 7.3335 13.292V6.58257C6.18334 6.28654 5.3335 5.24248 5.3335 3.99992C5.3335 2.52716 6.5274 1.33325 8.00016 1.33325C9.4729 1.33325 10.6668 2.52716 10.6668 3.99992C10.6668 5.24248 9.81696 6.28654 8.66683 6.58257V13.292C11.0793 12.9912 12.9914 11.0791 13.2922 8.66658H11.3335V7.33325H14.6339C14.6557 7.55252 14.6668 7.77492 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 7.77492 1.34464 7.55252 1.36642 7.33325ZM8.00016 5.33325C8.73656 5.33325 9.3335 4.7363 9.3335 3.99992C9.3335 3.26354 8.73656 2.66659 8.00016 2.66659C7.26376 2.66659 6.66683 3.26354 6.66683 3.99992C6.66683 4.7363 7.26376 5.33325 8.00016 5.33325Z" fill="currentColor"/>
    </svg>
  )
}
