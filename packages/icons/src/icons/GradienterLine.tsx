import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GradienterLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.36621 8.66671H2.70789C3.03595 11.2976 5.28021 13.3334 7.99993 13.3334C10.7197 13.3334 12.9639 11.2976 13.292 8.66671H14.6337C14.2992 12.0356 11.4569 14.6667 7.99993 14.6667C4.54306 14.6667 1.70069 12.0356 1.36621 8.66671ZM1.36621 7.33337C1.70069 3.96449 4.54306 1.33337 7.99993 1.33337C11.4569 1.33337 14.2992 3.96449 14.6337 7.33337H13.292C12.9639 4.7025 10.7197 2.66671 7.99993 2.66671C5.28021 2.66671 3.03595 4.7025 2.70789 7.33337H1.36621ZM7.99993 9.33337C7.2636 9.33337 6.66662 8.73644 6.66662 8.00004C6.66662 7.26364 7.2636 6.66671 7.99993 6.66671C8.73633 6.66671 9.33326 7.26364 9.33326 8.00004C9.33326 8.73644 8.73633 9.33337 7.99993 9.33337Z" fill="currentColor"/>
    </svg>
  )
}
