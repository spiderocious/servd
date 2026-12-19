import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignBottom({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 12.6667H14V14H2V12.6667ZM5.33333 8.66667H7.33333L4.66667 11.3333L2 8.66667H4V2H5.33333V8.66667ZM12 8.66667H14L11.3333 11.3333L8.66667 8.66667H10.6667V2H12V8.66667Z" fill="currentColor"/>
    </svg>
  )
}
