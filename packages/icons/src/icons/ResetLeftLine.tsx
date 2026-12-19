import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ResetLeftLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 7.99992C14.6668 11.6818 11.6821 14.6666 8.00016 14.6666C4.3183 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.3183 1.33325 8.00016 1.33325V2.66659C5.05463 2.66659 2.66683 5.0544 2.66683 7.99992C2.66683 10.9455 5.05463 13.3333 8.00016 13.3333C10.9457 13.3333 13.3335 10.9455 13.3335 7.99992C13.3335 6.16673 12.4086 4.54957 11 3.58959L11.0002 5.33325H9.66683V1.33325H13.6668V2.66659L12.0007 2.66651C13.6197 3.88281 14.6668 5.81907 14.6668 7.99992Z" fill="currentColor"/>
    </svg>
  )
}
