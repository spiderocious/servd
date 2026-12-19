import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MicrosoftFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.66717 2V7.66667H2.00049V2H7.66717ZM7.66717 14H2.00049V8.33333H7.66717V14ZM8.33384 2H14.0005V7.66667H8.33384V2ZM14.0005 8.33333V14H8.33384V8.33333H14.0005Z" fill="currentColor"/>
    </svg>
  )
}
