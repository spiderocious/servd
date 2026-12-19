import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UserLocationFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 9.33317V14.6665H2.6665C2.6665 11.721 5.05432 9.33317 7.99984 9.33317ZM7.99984 8.6665C5.78984 8.6665 3.99984 6.8765 3.99984 4.6665C3.99984 2.4565 5.78984 0.666504 7.99984 0.666504C10.2098 0.666504 11.9998 2.4565 11.9998 4.6665C11.9998 6.8765 10.2098 8.6665 7.99984 8.6665ZM13.8854 13.8854L11.9998 15.7711L10.1142 13.8854C9.07284 12.844 9.07284 11.1556 10.1142 10.1142C11.1556 9.07284 12.844 9.07284 13.8854 10.1142C14.9268 11.1556 14.9268 12.844 13.8854 13.8854ZM11.9998 11.3332C11.6316 11.3332 11.3332 11.6316 11.3332 11.9998C11.3332 12.368 11.6316 12.6665 11.9998 12.6665C12.368 12.6665 12.6665 12.368 12.6665 11.9998C12.6665 11.6316 12.368 11.3332 11.9998 11.3332Z" fill="currentColor"/>
    </svg>
  )
}
