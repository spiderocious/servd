import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UserReceivedLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33317 9.50117V10.8941C8.9161 10.7467 8.46737 10.6665 7.99984 10.6665C5.7907 10.6665 3.99984 12.4574 3.99984 14.6665H2.6665C2.6665 11.721 5.05432 9.33317 7.99984 9.33317C8.46024 9.33317 8.90704 9.3915 9.33317 9.50117ZM7.99984 8.6665C5.78984 8.6665 3.99984 6.8765 3.99984 4.6665C3.99984 2.4565 5.78984 0.666504 7.99984 0.666504C10.2098 0.666504 11.9998 2.4565 11.9998 4.6665C11.9998 6.8765 10.2098 8.6665 7.99984 8.6665ZM7.99984 7.33317C9.47317 7.33317 10.6665 6.13984 10.6665 4.6665C10.6665 3.19317 9.47317 1.99984 7.99984 1.99984C6.5265 1.99984 5.33317 3.19317 5.33317 4.6665C5.33317 6.13984 6.5265 7.33317 7.99984 7.33317ZM12.9454 11.3332H15.336V12.6665H12.9454L14.1644 13.8854L13.2216 14.8282L10.3932 11.9998L13.2216 9.17144L14.1644 10.1142L12.9454 11.3332Z" fill="currentColor"/>
    </svg>
  )
}
