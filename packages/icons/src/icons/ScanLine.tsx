import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ScanLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.78101 2.83807L8.94296 8.00004L8.00016 8.94284L3.78692 4.72961C3.08488 5.63273 2.66683 6.76757 2.66683 8.00004C2.66683 10.9456 5.05464 13.3334 8.00016 13.3334C10.9457 13.3334 13.3335 10.9456 13.3335 8.00004C13.3335 5.05452 10.9457 2.66671 8.00016 2.66671C7.39003 2.66671 6.80376 2.76917 6.25777 2.95782L5.23297 1.93302C6.07586 1.54795 7.01296 1.33337 8.00016 1.33337C11.682 1.33337 14.6668 4.31814 14.6668 8.00004C14.6668 11.6819 11.682 14.6667 8.00016 14.6667C4.31826 14.6667 1.3335 11.6819 1.3335 8.00004C1.3335 5.91899 2.28702 4.06065 3.78101 2.83807Z" fill="currentColor"/>
    </svg>
  )
}
