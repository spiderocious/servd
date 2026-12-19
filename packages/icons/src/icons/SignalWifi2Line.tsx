import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SignalWifi2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00033 2C10.8566 2 13.4797 2.99789 15.5403 4.66405L8.00033 14L0.459961 4.66447C2.52052 2.99806 5.14389 2 8.00033 2ZM8.00033 8C7.05333 8 6.15759 8.2194 5.36112 8.61013L8.00033 11.8779L10.6393 8.61C9.84287 8.21933 8.94727 8 8.00033 8ZM8.00033 3.33333C5.98197 3.33333 4.05192 3.89457 2.38665 4.92786L4.50567 7.55133C5.54457 6.98713 6.73507 6.66667 8.00033 6.66667C9.26553 6.66667 10.4559 6.98707 11.4947 7.55113L13.6136 4.92755C11.9484 3.89445 10.0185 3.33333 8.00033 3.33333Z" fill="currentColor"/>
    </svg>
  )
}
