import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightDoubleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.7762 7.99988L8.6381 3.86182L7.6953 4.80462L10.8906 7.99988L7.6953 11.1951L8.6381 12.1379L12.7762 7.99988ZM9.00957 7.99988L4.87152 3.86182L3.92871 4.80462L7.12397 7.99988L3.92871 11.1951L4.87152 12.1379L9.00957 7.99988Z" fill="currentColor"/>
    </svg>
  )
}
