import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PianoGrandFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.3335 9.33337V11.3334H4.66683V9.33337H6.00016V11.3334H7.3335V9.33337H8.66683V11.3334H10.0002V9.33337H11.3335V11.3334H12.6668V9.33337H14.6668V13.3334C14.6668 13.7016 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7016 1.3335 13.3334V9.33337H3.3335ZM6.00016 1.33337C7.61976 1.33337 9.0465 2.15929 9.8823 3.40955C10.1132 3.75475 10.4928 4.00864 10.9038 4.09249C12.8003 4.47919 14.3296 6.04574 14.6174 8.00004H1.3335V6.00004C1.3335 3.42271 3.42284 1.33337 6.00016 1.33337Z" fill="currentColor"/>
    </svg>
  )
}
