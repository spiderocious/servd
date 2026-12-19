import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderChart2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333ZM2.66683 3.33333V12.6667H13.3335V4.66667H7.72403L6.39069 3.33333H2.66683ZM8.00016 6V8.66667H10.6668C10.6668 10.1394 9.4729 11.3333 8.00016 11.3333C6.5274 11.3333 5.3335 10.1394 5.3335 8.66667C5.3335 7.19393 6.5274 6 8.00016 6Z" fill="currentColor"/>
    </svg>
  )
}
