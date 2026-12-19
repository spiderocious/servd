import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatCheckLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.3032 12.6667L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V12C14.6668 12.3682 14.3684 12.6667 14.0002 12.6667H4.3032ZM3.84204 11.3333H13.3335V3.33333H2.66683V12.2567L3.84204 11.3333ZM7.52876 8.08087L10.3572 5.25245L11.3 6.19526L7.52876 9.96647L4.93604 7.3738L5.87884 6.43097L7.52876 8.08087Z" fill="currentColor"/>
    </svg>
  )
}
