import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ThunderstormsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3255 12.0002L12.1361 10.9464C12.2706 10.7716 12.3434 10.5572 12.3434 10.3367C12.3434 9.78443 11.8958 9.3367 11.3434 9.3367H9.99984V6.68623C9.99984 6.37562 9.8555 6.08266 9.60924 5.89338C9.17137 5.5568 8.54357 5.63892 8.20697 6.07679L3.96337 11.5976C2.02816 10.7974 0.666504 8.89116 0.666504 6.66683C0.666504 3.72131 3.05432 1.3335 5.99984 1.3335C8.2631 1.3335 10.1971 2.74327 10.9716 4.73259C11.1966 4.68943 11.4289 4.66683 11.6665 4.66683C13.6916 4.66683 15.3332 6.30845 15.3332 8.3335C15.3332 10.3586 13.6916 12.0002 11.6665 12.0002H11.3255ZM8.6665 10.67H10.6665L7.33317 15.0034V12.0034H5.33317L8.6665 7.66683V10.67Z" fill="currentColor"/>
    </svg>
  )
}
