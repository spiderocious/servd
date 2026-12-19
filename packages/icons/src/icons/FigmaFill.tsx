import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FigmaFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.55528 3.55559C3.55528 2.32829 4.55021 1.33337 5.7775 1.33337H7.99964H10.2218C11.4492 1.33337 12.444 2.32829 12.444 3.55559C12.444 4.78289 11.4492 5.77782 10.2218 5.77782H7.9997L7.99964 8.00004V10.2222V12.4445C7.99964 13.6718 7.0047 14.6667 5.7774 14.6667C4.5501 14.6667 3.55518 13.6718 3.55518 12.4445C3.55518 11.2172 4.5501 10.2222 5.7774 10.2222C4.5501 10.2222 3.55518 9.22737 3.55518 8.00004C3.55518 6.77277 4.5501 5.77782 5.7774 5.77782C4.5501 5.77782 3.55528 4.78289 3.55528 3.55559ZM7.99964 8.00004C7.99964 9.22737 8.99457 10.2222 10.2218 10.2222C11.4492 10.2222 12.444 9.22737 12.444 8.00004C12.444 6.77277 11.4492 5.77782 10.2218 5.77782C8.99457 5.77782 7.99964 6.77277 7.99964 8.00004Z" fill="currentColor"/>
    </svg>
  )
}
