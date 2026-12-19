import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderUnknowLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333ZM2.66683 3.33333V12.6667H13.3335V4.66667H7.72403L6.39069 3.33333H2.66683ZM7.3335 10.6667H8.66683V12H7.3335V10.6667ZM5.7117 7.209C5.92441 6.13946 6.86816 5.33333 8.00016 5.33333C9.28883 5.33333 10.3335 6.378 10.3335 7.66667C10.3335 8.95533 9.28883 10 8.00016 10H7.3335V8.66667H8.00016C8.55243 8.66667 9.00016 8.21893 9.00016 7.66667C9.00016 7.1144 8.55243 6.66667 8.00016 6.66667C7.51503 6.66667 7.11056 7.01213 7.01936 7.47053L5.7117 7.209Z" fill="currentColor"/>
    </svg>
  )
}
