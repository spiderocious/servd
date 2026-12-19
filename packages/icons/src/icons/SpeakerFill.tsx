import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SpeakerFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66667 1.33325H13.3333C13.7015 1.33325 14 1.63173 14 1.99992V13.9999C14 14.3681 13.7015 14.6666 13.3333 14.6666H2.66667C2.29848 14.6666 2 14.3681 2 13.9999V1.99992C2 1.63173 2.29848 1.33325 2.66667 1.33325ZM8 13.3333C9.84093 13.3333 11.3333 11.8409 11.3333 9.99992C11.3333 8.15898 9.84093 6.66658 8 6.66658C6.15905 6.66658 4.66667 8.15898 4.66667 9.99992C4.66667 11.8409 6.15905 13.3333 8 13.3333ZM8 5.33325C8.55227 5.33325 9 4.88554 9 4.33325C9 3.78097 8.55227 3.33325 8 3.33325C7.44773 3.33325 7 3.78097 7 4.33325C7 4.88554 7.44773 5.33325 8 5.33325ZM8 11.9999C6.8954 11.9999 6 11.1045 6 9.99992C6 8.89532 6.8954 7.99992 8 7.99992C9.1046 7.99992 10 8.89532 10 9.99992C10 11.1045 9.1046 11.9999 8 11.9999Z" fill="currentColor"/>
    </svg>
  )
}
