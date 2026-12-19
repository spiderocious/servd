import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SignalWifi3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00033 2C10.8566 2 13.4797 2.99789 15.5403 4.66405L8.00033 14L0.459961 4.66447C2.52052 2.99806 5.14389 2 8.00033 2ZM8.00033 6.66667C6.7352 6.66667 5.54484 6.98707 4.50603 7.55113L8.00033 11.8779L11.4946 7.55107C10.4558 6.987 9.26547 6.66667 8.00033 6.66667ZM8.00033 3.33333C5.98197 3.33333 4.05192 3.89457 2.38665 4.92786L3.65626 6.49902C4.93344 5.75775 6.41733 5.33333 8.00033 5.33333C9.5834 5.33333 11.0674 5.75778 12.3446 6.49909L13.6136 4.92755C11.9484 3.89445 10.0185 3.33333 8.00033 3.33333Z" fill="currentColor"/>
    </svg>
  )
}
