import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SlashCommands2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.3335 1.33333C2.22893 1.33333 1.3335 2.22876 1.3335 3.33333V12.6667C1.3335 13.7713 2.22893 14.6667 3.3335 14.6667H12.6668C13.7714 14.6667 14.6668 13.7713 14.6668 12.6667V3.33333C14.6668 2.22876 13.7714 1.33333 12.6668 1.33333H3.3335ZM2.66683 3.33333C2.66683 2.96514 2.96531 2.66666 3.3335 2.66666H12.6668C13.035 2.66666 13.3335 2.96514 13.3335 3.33333V12.6667C13.3335 13.0349 13.035 13.3333 12.6668 13.3333H3.3335C2.96531 13.3333 2.66683 13.0349 2.66683 12.6667V3.33333ZM6.48228 12L11.0537 3.99999H9.51803L4.94662 12H6.48228Z" fill="currentColor"/>
    </svg>
  )
}
