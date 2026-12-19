import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightLongFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3331 8.66684L1.33301 7.33357H10.3905V3.72412L14.6666 8.00024L10.3905 12.2764V8.66691L1.3331 8.66684Z" fill="currentColor"/>
    </svg>
  )
}
