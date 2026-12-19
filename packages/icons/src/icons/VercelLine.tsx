import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VercelLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M15.3332 14.432L7.99984 1.56812L0.666504 14.432H15.3332ZM13.0383 13.0987H2.96137L7.99984 4.26036L13.0383 13.0987Z" fill="currentColor"/>
    </svg>
  )
}
