import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function H4({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 13.3333H7.3335V8.66666H2.66683V13.3333H1.3335V2.66666H2.66683V7.33332H7.3335V2.66666H8.66683V13.3333ZM14.6668 5.33332V10.6667H15.6668V12H14.6668V13.3333H13.3335V12H9.66683V11.1067L13.0002 5.33332H14.6668ZM13.3335 7.42199L11.4602 10.6667H13.3335V7.42199Z" fill="currentColor"/>
    </svg>
  )
}
