import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ServiceBellFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.99984 2V3.33333H8.6665V4.03292C12.0354 4.3674 14.6665 7.2098 14.6665 10.6667H1.33317C1.33317 7.2098 3.96429 4.3674 7.33317 4.03292V3.33333H5.99984V2H9.99984ZM15.3332 13.3333V12H0.666504V13.3333H15.3332Z" fill="currentColor"/>
    </svg>
  )
}
