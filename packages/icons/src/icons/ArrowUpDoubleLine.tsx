import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowUpDoubleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99988 3.22412L3.86182 7.36217L4.80462 8.30497L7.99988 5.10973L11.1951 8.30497L12.1379 7.36217L7.99988 3.22412ZM7.99988 6.99071L3.86182 11.1288L4.80462 12.0716L7.99988 8.87631L11.1951 12.0716L12.1379 11.1288L7.99988 6.99071Z" fill="currentColor"/>
    </svg>
  )
}
