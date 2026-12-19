import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Home5Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V6.32605C2 6.12032 2.09498 5.92611 2.25737 5.79981L7.59073 1.65166C7.83147 1.46442 8.16853 1.46442 8.40927 1.65166L13.7426 5.79981C13.905 5.92611 14 6.12032 14 6.32605V13.3333ZM7.33333 8.66667V12.6667H8.66667V8.66667H7.33333Z" fill="currentColor"/>
    </svg>
  )
}
