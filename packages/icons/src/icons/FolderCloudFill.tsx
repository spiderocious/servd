import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderCloudFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V8.24027C14.0017 7.29387 12.903 6.66667 11.6668 6.66667C9.9321 6.66667 8.46783 7.902 8.0931 9.52113C7.2343 10.0871 6.66683 11.0596 6.66683 12.1667C6.66683 12.8499 6.88323 13.4826 7.25123 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667ZM9.3345 10.4021C8.5645 10.6194 8.00016 11.3271 8.00016 12.1667C8.00016 13.1792 8.82096 14 9.8335 14H13.5002C14.5127 14 15.3335 13.1792 15.3335 12.1667C15.3335 11.3271 14.7692 10.6194 13.9992 10.4021C14.0367 9.1052 12.9653 8 11.6668 8C10.3684 8 9.29696 9.1052 9.3345 10.4021Z" fill="currentColor"/>
    </svg>
  )
}
