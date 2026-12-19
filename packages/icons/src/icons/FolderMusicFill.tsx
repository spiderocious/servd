import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderMusicFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333ZM7.3335 8.7C7.22576 8.67813 7.1143 8.66667 7.00016 8.66667C6.07969 8.66667 5.3335 9.41287 5.3335 10.3333C5.3335 11.2538 6.07969 12 7.00016 12C7.92063 12 8.66683 11.2538 8.66683 10.3333V7.33333H10.6668V6H7.3335V8.7Z" fill="currentColor"/>
    </svg>
  )
}
