import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UserHeartFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.8938 10.4392L12.0112 10.5572L12.1295 10.4392C12.7153 9.85337 13.665 9.85337 14.2508 10.4392C14.8366 11.025 14.8366 11.9747 14.2508 12.5605L12.0117 14.7996L9.7725 12.5605C9.1867 11.9747 9.1867 11.025 9.7725 10.4392C10.3583 9.85337 11.308 9.85337 11.8938 10.4392ZM7.99984 9.33317V14.6665H2.6665C2.6665 11.7766 4.96506 9.4235 7.8337 9.3357L7.99984 9.33317ZM7.99984 0.666504C10.2098 0.666504 11.9998 2.4565 11.9998 4.6665C11.9998 6.8765 10.2098 8.6665 7.99984 8.6665C5.78984 8.6665 3.99984 6.8765 3.99984 4.6665C3.99984 2.4565 5.78984 0.666504 7.99984 0.666504Z" fill="currentColor"/>
    </svg>
  )
}
