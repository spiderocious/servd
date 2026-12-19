import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TwitchFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0005 2V9.82607L10.87 12.9565H8.26137L6.63665 14.5217H4.60918V12.9565H2.00049V4.08695L2.81857 2H14.0005ZM12.957 3.04348H4.08744V10.8695H6.1744V12.4348L7.73963 10.8695H10.87L12.957 8.7826V3.04348ZM10.87 5.13043V8.26087H9.82657V5.13043H10.87ZM8.26137 5.13043V8.26087H7.2179V5.13043H8.26137Z" fill="currentColor"/>
    </svg>
  )
}
