import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UserStarFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 9.33317V14.6665H2.6665C2.6665 11.721 5.05432 9.33317 7.99984 9.33317ZM11.9998 14.3332L10.0406 15.3632L10.4148 13.1815L8.82964 11.6364L11.0202 11.3182L11.9998 9.33317L12.9795 11.3182L15.17 11.6364L13.5849 13.1815L13.9591 15.3632L11.9998 14.3332ZM7.99984 8.6665C5.78984 8.6665 3.99984 6.8765 3.99984 4.6665C3.99984 2.4565 5.78984 0.666504 7.99984 0.666504C10.2098 0.666504 11.9998 2.4565 11.9998 4.6665C11.9998 6.8765 10.2098 8.6665 7.99984 8.6665Z" fill="currentColor"/>
    </svg>
  )
}
