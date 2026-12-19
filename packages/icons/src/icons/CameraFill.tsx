import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CameraFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.00016 2H10.0002L11.3335 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V4C1.3335 3.63181 1.63198 3.33333 2.00016 3.33333H4.66683L6.00016 2ZM8.00016 12.6667C10.2093 12.6667 12.0002 10.8758 12.0002 8.66667C12.0002 6.45753 10.2093 4.66667 8.00016 4.66667C5.79102 4.66667 4.00016 6.45753 4.00016 8.66667C4.00016 10.8758 5.79102 12.6667 8.00016 12.6667ZM8.00016 11.3333C6.5274 11.3333 5.3335 10.1394 5.3335 8.66667C5.3335 7.19393 6.5274 6 8.00016 6C9.4729 6 10.6668 7.19393 10.6668 8.66667C10.6668 10.1394 9.4729 11.3333 8.00016 11.3333Z" fill="currentColor"/>
    </svg>
  )
}
