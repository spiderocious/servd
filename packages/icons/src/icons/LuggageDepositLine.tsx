import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LuggageDepositLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.99984 2C10.368 2 10.6665 2.29848 10.6665 2.66667V4H13.3332C13.7014 4 13.9998 4.29848 13.9998 4.66667V12.6667H15.3332V14H0.666504V12.6667H1.99984V4.66667C1.99984 4.29848 2.29832 4 2.6665 4H5.33317V2.66667C5.33317 2.29848 5.63165 2 5.99984 2H9.99984ZM5.33317 5.33333H3.33317V12.6667H5.33317V5.33333ZM9.33317 5.33333H6.6665V12.6667H9.33317V5.33333ZM12.6665 5.33333H10.6665V12.6667H12.6665V5.33333ZM9.33317 3.33333H6.6665V4H9.33317V3.33333Z" fill="currentColor"/>
    </svg>
  )
}
