import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FontFamily({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.70265 14.6667H2.2666L7.33327 2H8.6666L13.7333 14.6667H12.2972L10.6972 10.6667H5.30265L3.70265 14.6667ZM5.83598 9.33333H10.1639L7.99994 3.92345L5.83598 9.33333Z" fill="currentColor"/>
    </svg>
  )
}
