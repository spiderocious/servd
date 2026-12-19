import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChessFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 10.6667H11.8719C11.6066 9.45667 10.8955 8.56853 9.4316 7.941C9.28493 7.87807 9.2064 7.7142 9.25687 7.56287C9.3014 7.42907 9.4336 7.34473 9.57367 7.36067L12.5637 7.70053C12.8285 7.73067 13.0857 7.6002 13.2179 7.36893L13.7685 6.40529C13.9075 6.16203 13.8795 5.8578 13.6986 5.64391L10.3333 1.6668V0.191406C6.22415 1.89314 3.33339 5.94231 3.33333 10.6667ZM2.66667 11.3333H12.6667V13.3333H13.3333V14.6667H2V13.3333H2.66667V11.3333ZM10 4.66667C10 5.03485 9.70153 5.33333 9.33333 5.33333C8.96513 5.33333 8.66667 5.03485 8.66667 4.66667C8.66667 4.29848 8.96513 4 9.33333 4C9.70153 4 10 4.29848 10 4.66667Z" fill="currentColor"/>
    </svg>
  )
}
