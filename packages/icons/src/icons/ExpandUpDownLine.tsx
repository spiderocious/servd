import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandUpDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.138 6.0287L7.99998 1.89062L3.86192 6.0287L4.80472 6.9715L7.99998 3.77625L11.1952 6.9715L12.138 6.0287ZM3.86182 9.97163L7.99992 14.1097L12.138 9.97163L11.1951 9.02883L7.99992 12.2241L4.80462 9.02883L3.86182 9.97163Z" fill="currentColor"/>
    </svg>
  )
}
