import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderOpenFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 14C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333H13.3335C13.7017 3.33333 14.0002 3.63181 14.0002 4V6H2.66683V12.664L4.00016 7.33333H15.0002L13.4598 13.495C13.3856 13.7918 13.1189 14 12.813 14H2.00016Z" fill="currentColor"/>
    </svg>
  )
}
