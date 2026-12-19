import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuFold4Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.9998 2.66675H4.66645V4.00008H13.9998V2.66675ZM13.9998 7.33342H7.33313V8.66675H13.9998V7.33342ZM13.9998 12.0001H4.66645V13.3334H13.9998V12.0001ZM1.32617 5.87616L2.26898 4.93335L5.33311 7.99748L2.26898 11.0616L1.32617 10.1188L3.44749 7.99748L1.32617 5.87616Z" fill="currentColor"/>
    </svg>
  )
}
