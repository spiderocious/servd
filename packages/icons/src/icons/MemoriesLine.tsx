import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MemoriesLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 7.99992C14.6668 4.31802 11.682 1.33325 8.00016 1.33325C5.81932 1.33325 3.88306 2.38042 2.66676 3.99937L2.66683 2.33325H1.3335V6.33325H5.3335V4.99992L3.58984 5.00008C4.54981 3.59148 6.16698 2.66659 8.00016 2.66659C10.9457 2.66659 13.3335 5.0544 13.3335 7.99992C13.3335 10.9455 10.9457 13.3333 8.00016 13.3333C5.05464 13.3333 2.66683 10.9455 2.66683 7.99992H1.3335C1.3335 11.6818 4.31826 14.6666 8.00016 14.6666C11.682 14.6666 14.6668 11.6818 14.6668 7.99992ZM7.1851 5.67874L10.2508 7.72258C10.4487 7.85452 10.4487 8.14532 10.2508 8.27725L7.18503 10.3211C6.96356 10.4688 6.66683 10.31 6.66683 10.0437V5.95609C6.66683 5.68986 6.96356 5.53107 7.1851 5.67874Z" fill="currentColor"/>
    </svg>
  )
}
