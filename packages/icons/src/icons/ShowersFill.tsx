import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShowersFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.99984 12.0002H5.99984V14.0002H4.6665V11.8322C2.3662 11.2401 0.666504 9.15196 0.666504 6.66683C0.666504 3.72131 3.05432 1.3335 5.99984 1.3335C8.2631 1.3335 10.1971 2.74327 10.9716 4.73259C11.1966 4.68943 11.4289 4.66683 11.6665 4.66683C13.6916 4.66683 15.3332 6.30845 15.3332 8.3335C15.3332 10.3586 13.6916 12.0002 11.6665 12.0002H11.3332V14.0002H9.99984V12.0002ZM7.33317 13.3335H8.6665V15.3335H7.33317V13.3335Z" fill="currentColor"/>
    </svg>
  )
}
