import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SnowyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.0177 11.6197C2.05369 10.833 0.666504 8.9119 0.666504 6.66683C0.666504 3.72131 3.05432 1.3335 5.99984 1.3335C8.2631 1.3335 10.1971 2.74327 10.9716 4.73259C11.1966 4.68943 11.4289 4.66683 11.6665 4.66683C13.6916 4.66683 15.3332 6.30845 15.3332 8.3335C15.3332 10.2462 13.8686 11.8168 11.9998 11.9852C11.9918 9.78296 10.204 8.00016 7.99984 8.00016C5.91903 8.00016 4.20931 9.58903 4.0177 11.6197ZM8.6665 10.8455L9.9759 10.0895L10.6426 11.2442L9.33317 12.0002L10.6426 12.7562L9.9759 13.9108L8.6665 13.1548V14.6668H7.33317V13.1548L6.02377 13.9108L5.3571 12.7562L6.6665 12.0002L5.3571 11.2442L6.02377 10.0895L7.33317 10.8455V9.3335H8.6665V10.8455Z" fill="currentColor"/>
    </svg>
  )
}
