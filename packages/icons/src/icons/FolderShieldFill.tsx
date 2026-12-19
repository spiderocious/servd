import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderShieldFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333ZM5.3335 6V9.26933C5.3335 9.86373 5.63056 10.4188 6.12514 10.7485L8.00016 11.9985L9.87516 10.7485C10.3698 10.4188 10.6668 9.86373 10.6668 9.26933V6H5.3335ZM6.66683 9.26933V7.33333H9.3335V9.26933C9.3335 9.41793 9.25923 9.55667 9.13556 9.63913L8.00016 10.3961L6.86476 9.63913C6.7411 9.55667 6.66683 9.41793 6.66683 9.26933Z" fill="currentColor"/>
    </svg>
  )
}
