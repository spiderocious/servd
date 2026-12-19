import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SpeakerLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 2.66659V13.3333H12.6667V2.66659H3.33333ZM2.66667 1.33325H13.3333C13.7015 1.33325 14 1.63173 14 1.99992V13.9999C14 14.3681 13.7015 14.6666 13.3333 14.6666H2.66667C2.29848 14.6666 2 14.3681 2 13.9999V1.99992C2 1.63173 2.29848 1.33325 2.66667 1.33325ZM8 11.3333C8.92047 11.3333 9.66667 10.5871 9.66667 9.66658C9.66667 8.74612 8.92047 7.99992 8 7.99992C7.07953 7.99992 6.33333 8.74612 6.33333 9.66658C6.33333 10.5871 7.07953 11.3333 8 11.3333ZM8 12.6666C6.34315 12.6666 5 11.3235 5 9.66658C5 8.00972 6.34315 6.66658 8 6.66658C9.65687 6.66658 11 8.00972 11 9.66658C11 11.3235 9.65687 12.6666 8 12.6666ZM8 5.66658C7.44773 5.66658 7 5.21887 7 4.66658C7 4.1143 7.44773 3.66659 8 3.66659C8.55227 3.66659 9 4.1143 9 4.66658C9 5.21887 8.55227 5.66658 8 5.66658Z" fill="currentColor"/>
    </svg>
  )
}
