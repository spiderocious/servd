import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatSmileFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.3032 12.6667L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V12C14.6668 12.3682 14.3684 12.6667 14.0002 12.6667H4.3032ZM4.66683 6.66667C4.66683 8.5076 6.15922 10 8.00016 10C9.8411 10 11.3335 8.5076 11.3335 6.66667H10.0002C10.0002 7.77127 9.10476 8.66667 8.00016 8.66667C6.89556 8.66667 6.00016 7.77127 6.00016 6.66667H4.66683Z" fill="currentColor"/>
    </svg>
  )
}
