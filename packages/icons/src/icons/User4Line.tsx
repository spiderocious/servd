import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function User4Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33317 13.3335H12.6665V14.6668H3.33317V13.3335ZM7.99984 12.0002C5.05432 12.0002 2.6665 9.61236 2.6665 6.66683C2.6665 3.72131 5.05432 1.3335 7.99984 1.3335C10.9454 1.3335 13.3332 3.72131 13.3332 6.66683C13.3332 9.61236 10.9454 12.0002 7.99984 12.0002ZM7.99984 10.6668C10.209 10.6668 11.9998 8.87596 11.9998 6.66683C11.9998 4.45769 10.209 2.66683 7.99984 2.66683C5.7907 2.66683 3.99984 4.45769 3.99984 6.66683C3.99984 8.87596 5.7907 10.6668 7.99984 10.6668Z" fill="currentColor"/>
    </svg>
  )
}
