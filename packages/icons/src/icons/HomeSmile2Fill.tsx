import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HomeSmile2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 13.3334C14 13.7016 13.7015 14.0001 13.3333 14.0001H2.66667C2.29848 14.0001 2 13.7016 2 13.3334V6.20936C2 6.00524 2.09351 5.81237 2.25377 5.68594L7.58713 1.4787C7.8292 1.2877 8.1708 1.2877 8.41287 1.4787L13.7462 5.68594C13.9065 5.81237 14 6.00524 14 6.20936V13.3334ZM4.66667 8.00008C4.66667 9.84102 6.15905 11.3334 8 11.3334C9.84093 11.3334 11.3333 9.84102 11.3333 8.00008H10C10 9.10468 9.1046 10.0001 8 10.0001C6.8954 10.0001 6 9.10468 6 8.00008H4.66667Z" fill="currentColor"/>
    </svg>
  )
}
