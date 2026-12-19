import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Elipses2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.75 6.75C12.3023 6.75 12.75 7.19772 12.75 7.75C12.75 8.30228 12.3023 8.75 11.75 8.75C11.1977 8.75 10.75 8.30228 10.75 7.75C10.75 7.19772 11.1977 6.75 11.75 6.75Z" fill="currentColor"/>
      <path d="M8 6.75C8.55228 6.75 9 7.19772 9 7.75C9 8.30228 8.55228 8.75 8 8.75C7.44772 8.75 7 8.30228 7 7.75C7 7.19772 7.44772 6.75 8 6.75Z" fill="currentColor"/>
      <path d="M4.25 6.75C4.80228 6.75 5.25 7.19771 5.25 7.75C5.25 8.30228 4.80228 8.75 4.25 8.75C3.69772 8.75 3.25 8.30228 3.25 7.75C3.25 7.19771 3.69772 6.75 4.25 6.75Z" fill="currentColor"/>
    </svg>
  )
}
