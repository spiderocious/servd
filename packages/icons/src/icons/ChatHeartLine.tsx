import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatHeartLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.3032 12.6667L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V12C14.6668 12.3682 14.3684 12.6667 14.0002 12.6667H4.3032ZM2.66683 12.2567L3.84204 11.3333H13.3335V3.33333H2.66683V12.2567ZM8.01203 9.7998L5.77284 7.56067C5.18705 6.97487 5.18705 6.02513 5.77284 5.43934C6.35862 4.85355 7.30836 4.85355 7.89416 5.43934L8.01203 5.55719L8.12983 5.43934C8.71563 4.85355 9.66536 4.85355 10.2512 5.43934C10.837 6.02513 10.837 6.97487 10.2512 7.56067L8.01203 9.7998Z" fill="currentColor"/>
    </svg>
  )
}
