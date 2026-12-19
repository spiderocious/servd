import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TerminalLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3331 7.99992L2.61908 12.714L1.67627 11.7712L5.4475 7.99992L1.67627 4.2287L2.61908 3.28589L7.3331 7.99992ZM7.3331 12.6666H13.9998V13.9999H7.3331V12.6666Z" fill="currentColor"/>
    </svg>
  )
}
