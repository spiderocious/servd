import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UserFollowFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.6665 9.37444V14.6665H2.6665C2.6665 11.721 5.05432 9.33317 7.99984 9.33317C8.22564 9.33317 8.4481 9.34717 8.6665 9.37444ZM7.99984 8.6665C5.78984 8.6665 3.99984 6.8765 3.99984 4.6665C3.99984 2.4565 5.78984 0.666504 7.99984 0.666504C10.2098 0.666504 11.9998 2.4565 11.9998 4.6665C11.9998 6.8765 10.2098 8.6665 7.99984 8.6665ZM11.8618 13.276L14.2188 10.919L15.1616 11.8618L11.8618 15.1616L9.50477 12.8046L10.4476 11.8618L11.8618 13.276Z" fill="currentColor"/>
    </svg>
  )
}
