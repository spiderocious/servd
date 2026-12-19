import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ThumbDownFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6665 10H12.6665V2H14.6665C15.0347 2 15.3332 2.29848 15.3332 2.66667V9.33333C15.3332 9.70153 15.0347 10 14.6665 10ZM11.1379 10.8619L6.8709 15.1289C6.75364 15.2462 6.56793 15.2594 6.43522 15.1599L5.86684 14.7336C5.5437 14.4913 5.3981 14.0783 5.49774 13.6869L6.26662 10.6667H1.99984C1.26346 10.6667 0.666504 10.0697 0.666504 9.33333V7.93047C0.666504 7.75627 0.700624 7.5838 0.766931 7.4228L2.82984 2.41283C2.9327 2.16303 3.17615 2 3.4463 2H10.6665C11.0347 2 11.3332 2.29848 11.3332 2.66667V10.3905C11.3332 10.5673 11.2629 10.7369 11.1379 10.8619Z" fill="currentColor"/>
    </svg>
  )
}
