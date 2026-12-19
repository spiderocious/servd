import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SunCloudyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.65578 3.37344C7.42137 2.1484 8.7821 1.3335 10.3332 1.3335C12.7264 1.3335 14.6665 3.2736 14.6665 5.66683C14.6665 6.38704 14.4908 7.06623 14.1799 7.66383C14.8899 8.3325 15.3332 9.28123 15.3332 10.3335C15.3332 12.3586 13.6916 14.0002 11.6665 14.0002H5.99984C3.05432 14.0002 0.666504 11.6124 0.666504 8.66683C0.666504 5.72131 3.05432 3.3335 5.99984 3.3335C6.22192 3.3335 6.44083 3.34707 6.65578 3.37344ZM8.03677 3.73629C9.37817 4.29108 10.444 5.37735 10.9716 6.73256C11.1966 6.68943 11.4289 6.66683 11.6665 6.66683C12.1566 6.66683 12.6242 6.76296 13.0516 6.93743C13.2322 6.55162 13.3332 6.12102 13.3332 5.66683C13.3332 4.00998 11.99 2.66683 10.3332 2.66683C9.41164 2.66683 8.5871 3.08236 8.03677 3.73629Z" fill="currentColor"/>
    </svg>
  )
}
