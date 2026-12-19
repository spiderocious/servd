import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderUserFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333ZM8.00016 8.66667C8.92063 8.66667 9.66683 7.92047 9.66683 7C9.66683 6.07953 8.92063 5.33333 8.00016 5.33333C7.0797 5.33333 6.3335 6.07953 6.3335 7C6.3335 7.92047 7.0797 8.66667 8.00016 8.66667ZM5.3335 12H10.6668C10.6668 10.5273 9.4729 9.33333 8.00016 9.33333C6.5274 9.33333 5.3335 10.5273 5.3335 12Z" fill="currentColor"/>
    </svg>
  )
}
