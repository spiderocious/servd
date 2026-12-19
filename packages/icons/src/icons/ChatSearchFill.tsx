import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatSearchFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.3032 12.6667L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V8.53513C14.0785 8.1948 13.3954 8 12.6668 8C10.4577 8 8.66683 9.79087 8.66683 12C8.66683 12.2271 8.68576 12.4499 8.72216 12.6667H4.3032ZM15.9666 14.357L14.9643 13.3547C15.1989 12.9577 15.3335 12.4945 15.3335 12C15.3335 10.5273 14.1396 9.33333 12.6668 9.33333C11.1941 9.33333 10.0002 10.5273 10.0002 12C10.0002 13.4727 11.1941 14.6667 12.6668 14.6667C13.1614 14.6667 13.6245 14.5321 14.0215 14.2975L15.0238 15.2998L15.9666 14.357ZM14.0002 12C14.0002 12.7364 13.4032 13.3333 12.6668 13.3333C11.9304 13.3333 11.3335 12.7364 11.3335 12C11.3335 11.2636 11.9304 10.6667 12.6668 10.6667C13.4032 10.6667 14.0002 11.2636 14.0002 12Z" fill="currentColor"/>
    </svg>
  )
}
