import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function User2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.6665 14.6665C2.6665 11.721 5.05432 9.33317 7.99984 9.33317C10.9454 9.33317 13.3332 11.721 13.3332 14.6665H2.6665ZM8.6665 10.7218V13.3332H11.7722C11.2947 11.9822 10.1121 10.9643 8.6665 10.7218ZM7.33317 13.3332V10.7218C5.8876 10.9643 4.70494 11.9822 4.22744 13.3332H7.33317ZM7.99984 8.6665C5.78984 8.6665 3.99984 6.8765 3.99984 4.6665C3.99984 2.4565 5.78984 0.666504 7.99984 0.666504C10.2098 0.666504 11.9998 2.4565 11.9998 4.6665C11.9998 6.8765 10.2098 8.6665 7.99984 8.6665ZM7.99984 7.33317C9.47344 7.33317 10.6665 6.14012 10.6665 4.6665C10.6665 3.19288 9.47344 1.99984 7.99984 1.99984C6.52622 1.99984 5.33317 3.19288 5.33317 4.6665C5.33317 6.14012 6.52622 7.33317 7.99984 7.33317Z" fill="currentColor"/>
    </svg>
  )
}
