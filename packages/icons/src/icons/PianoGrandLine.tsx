import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PianoGrandLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.00016 1.33337C7.61976 1.33337 9.0465 2.15929 9.8823 3.40955C10.1132 3.75475 10.4928 4.00864 10.9038 4.09249C13.0117 4.52228 14.6668 6.40944 14.6668 8.66671V13.3334C14.6668 13.7016 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7016 1.3335 13.3334V6.00004C1.3335 3.42271 3.42284 1.33337 6.00016 1.33337ZM2.66683 12.6667H13.3335V9.33337H12.6668V11.3334H11.3335V9.33337H10.0002V11.3334H8.66683V9.33337H7.3335V11.3334H6.00016V9.33337H4.66683V11.3334H3.3335V9.33337H2.66683V12.6667ZM6.00016 2.66671C4.15922 2.66671 2.66683 4.15909 2.66683 6.00004V8.00004H13.2632C12.989 6.70377 11.9365 5.66399 10.6376 5.39913C9.8863 5.24594 9.20203 4.79127 8.77363 4.15043C8.17463 3.25451 7.15596 2.66671 6.00016 2.66671Z" fill="currentColor"/>
    </svg>
  )
}
