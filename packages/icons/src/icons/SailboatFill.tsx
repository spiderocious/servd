import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SailboatFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.99986 11.9999H13.9998C14.184 11.9999 14.3332 12.1491 14.3332 12.3332C14.3332 12.4053 14.3098 12.4755 14.2665 12.5332L12.8665 14.3999C12.7406 14.5677 12.543 14.6665 12.3332 14.6665H3.66652C3.45668 14.6665 3.25909 14.5677 3.13319 14.3999L1.73319 12.5332C1.62273 12.3859 1.65258 12.177 1.79986 12.0665C1.85756 12.0233 1.92773 11.9999 1.99986 11.9999ZM9.99984 1.61679V9.99985C9.99984 10.3681 9.70137 10.6665 9.33317 10.6665H2.6934C2.5093 10.6665 2.36006 10.5173 2.36006 10.3332C2.36006 10.2575 2.38582 10.1841 2.43311 10.125L9.40624 1.40856C9.52124 1.26481 9.73097 1.2415 9.87477 1.35651C9.95384 1.41976 9.99984 1.51553 9.99984 1.61679Z" fill="currentColor"/>
    </svg>
  )
}
