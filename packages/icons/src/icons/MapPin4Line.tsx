import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MapPin4Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33317 11.9587C4.7023 11.6306 2.6665 9.38632 2.6665 6.66659C2.6665 3.72107 5.05432 1.33325 7.99984 1.33325C10.9454 1.33325 13.3332 3.72107 13.3332 6.66659C13.3332 9.38632 11.2974 11.6306 8.6665 11.9587V13.9999H7.33317V11.9587ZM7.99984 10.6666C10.209 10.6666 11.9998 8.87572 11.9998 6.66659C11.9998 4.45745 10.209 2.66659 7.99984 2.66659C5.7907 2.66659 3.99984 4.45745 3.99984 6.66659C3.99984 8.87572 5.7907 10.6666 7.99984 10.6666ZM3.33317 14.6666H12.6665V15.9999H3.33317V14.6666Z" fill="currentColor"/>
    </svg>
  )
}
