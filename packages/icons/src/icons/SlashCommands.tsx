import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SlashCommands({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 2H3.33333V4.66667H2V2ZM6.52559 14H5.10669L9.47433 2H10.8932L6.52559 14ZM14 2H12.6667V4.66667H14V2Z" fill="currentColor"/>
    </svg>
  )
}
