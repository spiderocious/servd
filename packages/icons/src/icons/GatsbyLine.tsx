import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GatsbyLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.8346 14.6647C4.35372 14.5796 1.53446 11.8265 1.34417 8.37271L1.33594 8.16404L7.8346 14.6647ZM8.0006 1.33337C10.26 1.33337 12.2569 2.45735 13.4627 4.17667L12.3707 4.94199C11.4061 3.56617 9.8084 2.66671 8.0006 2.66671C5.73189 2.66671 3.79403 4.08327 3.02327 6.08015L9.92046 12.9774C11.5121 12.363 12.735 11.0073 13.1659 9.33364L10.3339 9.33337V8.00004H14.6673C14.6673 11.1508 12.4815 13.791 9.54366 14.4872L1.51342 6.45696C2.20962 3.51908 4.84986 1.33337 8.0006 1.33337Z" fill="currentColor"/>
    </svg>
  )
}
