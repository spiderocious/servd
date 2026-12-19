import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Swap3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.00022 3.94281L2.47162 5.47141L1.52881 4.5286L4.66688 1.39053L7.80496 4.5286L6.86216 5.47141L5.33355 3.94281L5.33354 7.33332H4.00022V3.94281ZM8.33356 4.66667C8.33356 6.32353 9.67669 7.66665 11.3336 7.66665C12.9904 7.66665 14.3336 6.32353 14.3336 4.66667C14.3336 3.00982 12.9904 1.66667 11.3336 1.66667C9.67669 1.66667 8.33356 3.00982 8.33356 4.66667ZM14.4716 11.4714L13.5288 10.5286L12.0002 12.0572V8.66665H10.6669V12.0572L9.1383 10.5286L8.1955 11.4714L11.3336 14.6095L14.4716 11.4714ZM7.33356 9.33332C7.33356 8.96512 7.0351 8.66665 6.6669 8.66665H2.66688C2.29869 8.66665 2.00022 8.96512 2.00022 9.33332V13.3333C2.00021 13.7015 2.29869 14 2.66688 14H6.6669C7.0351 14 7.33356 13.7015 7.33356 13.3333V9.33332Z" fill="currentColor"/>
    </svg>
  )
}
