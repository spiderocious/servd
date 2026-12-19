import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BookOpenLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 14V15.3333H7.3335V14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.00016C6.79663 2 7.51156 2.34917 8.00016 2.90279C8.48876 2.34917 9.2037 2 10.0002 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H8.66683ZM13.3335 12.6667V3.33333H10.0002C9.26376 3.33333 8.66683 3.93029 8.66683 4.66667V12.6667H13.3335ZM7.3335 12.6667V4.66667C7.3335 3.93029 6.73656 3.33333 6.00016 3.33333H2.66683V12.6667H7.3335Z" fill="currentColor"/>
    </svg>
  )
}
