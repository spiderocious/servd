import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileScanFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.9998 13.9948C13.9998 14.3672 13.7034 14.6666 13.3377 14.6667H2.66194C2.29638 14.6666 1.99984 14.3704 1.99984 14.0052V10H13.9998V13.9948ZM15.3332 8.66671H0.666504V7.33337H15.3332V8.66671ZM13.9998 6.00004H1.99984V1.99483C1.99984 1.63721 2.29772 1.33345 2.6652 1.33337H9.33317L13.9998 6.00004Z" fill="currentColor"/>
    </svg>
  )
}
