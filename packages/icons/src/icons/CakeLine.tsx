import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CakeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.6665 4.6666V7.33325H13.3332C13.7014 7.33325 13.9998 7.63171 13.9998 7.99991V13.3332H15.3332V14.6666H0.666504V13.3332H1.99984V7.99991C1.99984 7.63171 2.29832 7.33325 2.6665 7.33325H7.33317V4.6666H8.6665ZM12.6665 8.66658H3.33317V13.3332H12.6665V8.66658ZM9.2199 0.267883C9.77224 1.22447 9.44444 2.44765 8.4879 2.99993L7.33317 3.6666C6.7809 2.71001 7.10864 1.48683 8.06524 0.934553L9.2199 0.267883Z" fill="currentColor"/>
    </svg>
  )
}
