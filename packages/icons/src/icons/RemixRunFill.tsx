import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RemixRunFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.7435 13.3333C12.7435 12.6238 12.7435 11.9739 12.6356 10.5874C12.502 9.19452 11.7768 8.48852 10.5363 8.24045C12.0058 8.04965 13.0936 6.90485 13.0936 5.14941C13.0936 2.80248 11.5478 1.33325 8.43704 1.33325H2.6665V3.77917H7.8645C9.23857 3.77917 9.92564 4.36887 9.92564 5.34199C9.92564 6.44868 9.23857 6.86665 7.8645 6.86665H2.6665V9.36625H7.71184C8.79964 9.36625 9.39124 9.67152 9.48664 11.0454C9.55884 11.9837 9.54984 12.4483 9.5411 12.8939V12.8958C9.5383 13.0385 9.53557 13.1794 9.53557 13.3333H12.7435ZM2.6665 11.4697V13.333H6.74797V12.1405C6.74797 11.8899 6.62496 11.4697 6.05839 11.4697H2.6665Z" fill="currentColor"/>
    </svg>
  )
}
