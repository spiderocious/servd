import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderCloseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2C1.63198 2 1.3335 2.29848 1.3335 2.66667V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H8.66683V12.6667H2.66683V3.33333H6.39069L7.72403 4.66667H13.3335V8H14.6668V4C14.6668 3.63181 14.3684 3.33333 14.0002 3.33333H8.2763L6.94296 2H2.00016ZM13.6097 11.9999L15.0239 13.4141L14.0811 14.3569L12.6669 12.9427L11.2527 14.3569L10.3099 13.4141L11.7241 11.9999L10.3099 10.5857L11.2527 9.64293L12.6669 11.0571L14.0811 9.64293L15.0239 10.5857L13.6097 11.9999Z" fill="currentColor"/>
    </svg>
  )
}
