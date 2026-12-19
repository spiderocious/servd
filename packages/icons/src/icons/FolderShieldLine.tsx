import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderShieldLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333ZM2.66683 3.33333V12.6667H13.3335V4.66667H7.72403L6.39069 3.33333H2.66683ZM5.3335 6H10.6668V9.26933C10.6668 9.86373 10.3698 10.4188 9.87516 10.7485L8.00016 11.9985L6.12514 10.7485C5.63056 10.4188 5.3335 9.86373 5.3335 9.26933V6ZM6.66683 9.26933C6.66683 9.41793 6.7411 9.55667 6.86476 9.63913L8.00016 10.3961L9.13556 9.63913C9.25923 9.55667 9.3335 9.41793 9.3335 9.26933V7.33333H6.66683V9.26933Z" fill="currentColor"/>
    </svg>
  )
}
