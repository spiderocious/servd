import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MicrosoftLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33384 3.33333H3.33382V7.33333H7.33384V3.33333ZM8.66717 3.33333V7.33333H12.6672V3.33333H8.66717ZM12.6672 8.66667H8.66717V12.6667H12.6672V8.66667ZM7.33384 12.6667V8.66667H3.33382V12.6667H7.33384ZM2.00049 2H14.0005V14H2.00049V2Z" fill="currentColor"/>
    </svg>
  )
}
