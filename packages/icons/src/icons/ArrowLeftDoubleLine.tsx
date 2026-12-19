import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftDoubleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.22412 7.99988L7.36217 12.1379L8.30497 11.1951L5.10973 7.99988L8.30497 4.80462L7.36217 3.86182L3.22412 7.99988ZM6.99071 7.99988L11.1288 12.1379L12.0716 11.1951L8.87631 7.99988L12.0716 4.80462L11.1288 3.86182L6.99071 7.99988Z" fill="currentColor"/>
    </svg>
  )
}
