import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Elipses({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7 4C7 3.44772 7.44772 3 8 3C8.55228 3 9 3.44772 9 4C9 4.55228 8.55228 5 8 5C7.44772 5 7 4.55228 7 4Z" fill="currentColor"/>
      <path d="M7 7.75C7 7.19772 7.44772 6.75 8 6.75C8.55228 6.75 9 7.19772 9 7.75C9 8.30228 8.55228 8.75 8 8.75C7.44772 8.75 7 8.30228 7 7.75Z" fill="currentColor"/>
      <path d="M7 11.5C7 10.9477 7.44772 10.5 8 10.5C8.55228 10.5 9 10.9477 9 11.5C9 12.0523 8.55228 12.5 8 12.5C7.44772 12.5 7 12.0523 7 11.5Z" fill="currentColor"/>
    </svg>
  )
}
