import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HomeSmile2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6667 12.6668V6.53258L8 2.85125L3.33333 6.53258V12.6668H12.6667ZM14 13.3334C14 13.7016 13.7015 14.0001 13.3333 14.0001H2.66667C2.29848 14.0001 2 13.7016 2 13.3334V6.20936C2 6.00524 2.09351 5.81237 2.25377 5.68594L7.58713 1.4787C7.8292 1.2877 8.1708 1.2877 8.41287 1.4787L13.7462 5.68594C13.9065 5.81237 14 6.00524 14 6.20936V13.3334ZM4.66667 8.00008H6C6 9.10468 6.8954 10.0001 8 10.0001C9.1046 10.0001 10 9.10468 10 8.00008H11.3333C11.3333 9.84102 9.84093 11.3334 8 11.3334C6.15905 11.3334 4.66667 9.84102 4.66667 8.00008Z" fill="currentColor"/>
    </svg>
  )
}
