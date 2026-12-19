import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MapPin4Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33317 11.9587C4.7023 11.6306 2.6665 9.38632 2.6665 6.66659C2.6665 3.72107 5.05432 1.33325 7.99984 1.33325C10.9454 1.33325 13.3332 3.72107 13.3332 6.66659C13.3332 9.38632 11.2974 11.6306 8.6665 11.9587V13.9999H7.33317V11.9587ZM3.33317 14.6666H12.6665V15.9999H3.33317V14.6666Z" fill="currentColor"/>
    </svg>
  )
}
