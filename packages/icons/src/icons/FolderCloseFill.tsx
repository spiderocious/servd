import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderCloseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6668 8C13.3954 8 14.0785 8.1948 14.6668 8.53513V4C14.6668 3.63181 14.3684 3.33333 14.0002 3.33333H8.2763L6.94296 2H2.00016C1.63198 2 1.3335 2.29848 1.3335 2.66667V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H9.20196C8.86163 13.4117 8.66683 12.7286 8.66683 12C8.66683 9.79087 10.4577 8 12.6668 8ZM13.6097 11.9999L15.0239 13.4141L14.0811 14.3569L12.6669 12.9427L11.2527 14.3569L10.3099 13.4141L11.7241 11.9999L10.3099 10.5857L11.2527 9.64293L12.6669 11.0571L14.0811 9.64293L15.0239 10.5857L13.6097 11.9999Z" fill="currentColor"/>
    </svg>
  )
}
