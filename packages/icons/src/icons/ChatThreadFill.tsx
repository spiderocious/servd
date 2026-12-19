import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatThreadFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 14.6666L4.86094 13.8827C5.79643 14.383 6.86516 14.6666 8.00016 14.6666C11.682 14.6666 14.6668 11.6818 14.6668 7.99992C14.6668 4.31802 11.682 1.33325 8.00016 1.33325C4.31826 1.33325 1.3335 4.31802 1.3335 7.99992C1.3335 9.13492 1.61712 10.2037 2.11737 11.1391L1.3335 14.6666ZM10.2993 4.66658L10.1826 6.00008H11.3335V7.33338H10.066L9.9493 8.66672H11.3335V10.0001H9.8327L9.71603 11.3333H8.37763L8.49423 10.0001H7.15583L7.03916 11.3333H5.70076L5.81739 10.0001H4.66683V8.66672H5.93404L6.0507 7.33338H4.66683V6.00008H6.16734L6.28401 4.66658H7.62243L7.50576 6.00008H8.84423L8.9609 4.66658H10.2993ZM7.3891 7.33338L7.2725 8.66672H8.6109L8.72756 7.33338H7.3891Z" fill="currentColor"/>
    </svg>
  )
}
