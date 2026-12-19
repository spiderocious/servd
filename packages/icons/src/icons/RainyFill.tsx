import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RainyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.5732 12.0002L8.47124 9.89823C8.2109 9.6379 7.78877 9.6379 7.52844 9.89823L5.45408 11.9726C2.76494 11.6992 0.666504 9.4281 0.666504 6.66683C0.666504 3.72131 3.05432 1.3335 5.99984 1.3335C7.99764 1.3335 9.7389 2.43195 10.6526 4.05784C10.8738 4.01992 11.1012 4.00016 11.3332 4.00016C13.5423 4.00016 15.3332 5.79102 15.3332 8.00016C15.3332 10.2093 13.5423 12.0002 11.3332 12.0002H10.5732ZM6.8213 12.4883L7.99984 11.3098L9.17837 12.4883C9.82924 13.1392 9.82924 14.1945 9.17837 14.8454C8.5275 15.4962 7.47217 15.4962 6.8213 14.8454C6.17045 14.1945 6.17045 13.1392 6.8213 12.4883Z" fill="currentColor"/>
    </svg>
  )
}
