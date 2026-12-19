import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChinaRailwayFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 12.6667V8.66675L6 8.00008V6.00008H10V8.00008L8.66667 8.66675V12.6667L12 13.3334V14.6667H4V13.3334L7.33333 12.6667ZM6.66667 1.48209V0.666748H9.33333V1.48209C12.0053 2.08839 14 4.47797 14 7.33342C14 9.41575 12.9392 11.2503 11.3285 12.3262L10.5889 11.2167C11.8416 10.3799 12.6667 8.95302 12.6667 7.33342C12.6667 4.75609 10.5773 2.66675 8 2.66675C5.42267 2.66675 3.33333 4.75609 3.33333 7.33342C3.33333 8.95302 4.15839 10.3799 5.41113 11.2167L4.67145 12.3262C3.06079 11.2503 2 9.41575 2 7.33342C2 4.47797 3.99468 2.08839 6.66667 1.48209Z" fill="currentColor"/>
    </svg>
  )
}
