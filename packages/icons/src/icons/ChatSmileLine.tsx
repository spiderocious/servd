import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatSmileLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.3032 12.6667L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V12C14.6668 12.3682 14.3684 12.6667 14.0002 12.6667H4.3032ZM3.84204 11.3333H13.3335V3.33333H2.66683V12.2567L3.84204 11.3333ZM4.66683 6.66667H6.00016C6.00016 7.77127 6.89556 8.66667 8.00016 8.66667C9.10476 8.66667 10.0002 7.77127 10.0002 6.66667H11.3335C11.3335 8.5076 9.8411 10 8.00016 10C6.15922 10 4.66683 8.5076 4.66683 6.66667Z" fill="currentColor"/>
    </svg>
  )
}
