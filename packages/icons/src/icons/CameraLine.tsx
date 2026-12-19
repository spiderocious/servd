import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CameraLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.55245 3.33333L5.21912 4.66667H2.66683V12.6667H13.3335V4.66667H10.7812L9.4479 3.33333H6.55245ZM6.00016 2H10.0002L11.3335 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V4C1.3335 3.63181 1.63198 3.33333 2.00016 3.33333H4.66683L6.00016 2ZM8.00016 12C5.97512 12 4.3335 10.3584 4.3335 8.33333C4.3335 6.30829 5.97512 4.66667 8.00016 4.66667C10.0252 4.66667 11.6668 6.30829 11.6668 8.33333C11.6668 10.3584 10.0252 12 8.00016 12ZM8.00016 10.6667C9.28883 10.6667 10.3335 9.622 10.3335 8.33333C10.3335 7.04467 9.28883 6 8.00016 6C6.7115 6 5.66683 7.04467 5.66683 8.33333C5.66683 9.622 6.7115 10.6667 8.00016 10.6667Z" fill="currentColor"/>
    </svg>
  )
}
