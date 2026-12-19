import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftUpLongFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.243 13.1857L13.1858 12.243L6.78127 5.83839L9.33354 3.28613H3.28613L3.28614 9.33349L5.83844 6.78123L12.243 13.1857Z" fill="currentColor"/>
    </svg>
  )
}
