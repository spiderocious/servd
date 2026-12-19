import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Folder3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 5.33333V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V4.66667H14.0002C14.3684 4.66667 14.6668 4.96515 14.6668 5.33333ZM8.2763 3.33333H1.3335V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333Z" fill="currentColor"/>
    </svg>
  )
}
