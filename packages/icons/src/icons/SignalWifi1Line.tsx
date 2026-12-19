import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SignalWifi1Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00033 2C10.8566 2 13.4797 2.99789 15.5403 4.66405L8.00033 14L0.459961 4.66447C2.52052 2.99806 5.14389 2 8.00033 2ZM8.00033 10C7.53813 10 7.08873 10.0783 6.6668 10.2273L8.00033 11.8779L9.33327 10.2267C8.91367 10.08 8.4626 10 8.00033 10ZM8.00033 3.33333C5.98197 3.33333 4.05192 3.89457 2.38665 4.92786L5.79257 9.14367C6.46533 8.83733 7.21293 8.66667 8.00033 8.66667C8.78787 8.66667 9.53547 8.83733 10.2082 9.14367L13.6136 4.92755C11.9484 3.89445 10.0185 3.33333 8.00033 3.33333Z" fill="currentColor"/>
    </svg>
  )
}
