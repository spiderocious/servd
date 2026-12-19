import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SyringeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.4518 5.31945L13.509 6.26226L12.0948 4.84804L10.6805 6.26226L13.0376 8.61926L12.0948 9.56206L11.6234 9.09066L7.3807 13.3333H3.60946L2.19525 14.7475L1.25244 13.8047L2.66665 12.3905V8.61926L6.9093 4.37664L6.43789 3.90524L7.3807 2.96243L9.7377 5.31945L11.1519 3.90524L9.7377 2.49102L10.6805 1.54822L14.4518 5.31945ZM10.6805 8.14786L7.8521 5.31945L6.9093 6.26226L8.3235 7.67646L7.3807 8.61926L5.96648 7.20506L5.02367 8.14786L6.43789 9.56206L5.49508 10.5049L4.08087 9.09066L3.99999 9.1716V12H6.82843L10.6805 8.14786Z" fill="currentColor"/>
    </svg>
  )
}
