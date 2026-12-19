import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderImageFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333ZM6.66683 7C6.66683 6.44771 6.21912 6 5.66683 6C5.11454 6 4.66683 6.44771 4.66683 7C4.66683 7.55227 5.11454 8 5.66683 8C6.21912 8 6.66683 7.55227 6.66683 7ZM12.0002 11.3333L9.3335 7.33333L4.66683 11.3333H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
