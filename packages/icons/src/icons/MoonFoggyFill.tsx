import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoonFoggyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6668 13.5565V12.0001H9.3335V9.33345H2.22175C2.07728 8.80239 2.00016 8.24359 2.00016 7.66679C2.00016 4.62648 4.14247 2.08652 6.9999 1.47412C6.7845 2.05306 6.66683 2.67951 6.66683 3.33346C6.66683 6.27898 9.05463 8.66679 12.0002 8.66679C12.9689 8.66679 13.8773 8.40852 14.6603 7.95705C14.5454 10.5052 12.9246 12.6612 10.6668 13.5565ZM4.66683 13.3335H9.3335V14.6668H4.66683V13.3335ZM1.3335 10.6668H8.00016V12.0001H1.3335V10.6668Z" fill="currentColor"/>
    </svg>
  )
}
