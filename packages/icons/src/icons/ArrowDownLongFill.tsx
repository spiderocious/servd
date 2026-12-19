import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowDownLongFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66684 1.3331L7.33357 1.33301V10.3905H3.72412L8.00024 14.6666L12.2764 10.3905H8.66691L8.66684 1.3331Z" fill="currentColor"/>
    </svg>
  )
}
