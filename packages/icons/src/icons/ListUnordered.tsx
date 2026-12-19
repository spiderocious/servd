import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ListUnordered({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33333 2.66666H14V3.99999H5.33333V2.66666ZM3 4.33333C2.44771 4.33333 2 3.88561 2 3.33333C2 2.78104 2.44771 2.33333 3 2.33333C3.55229 2.33333 4 2.78104 4 3.33333C4 3.88561 3.55229 4.33333 3 4.33333ZM3 9C2.44771 9 2 8.55226 2 8C2 7.44773 2.44771 7 3 7C3.55229 7 4 7.44773 4 8C4 8.55226 3.55229 9 3 9ZM3 13.6C2.44771 13.6 2 13.1523 2 12.6C2 12.0477 2.44771 11.6 3 11.6C3.55229 11.6 4 12.0477 4 12.6C4 13.1523 3.55229 13.6 3 13.6ZM5.33333 7.33333H14V8.66666H5.33333V7.33333ZM5.33333 12H14V13.3333H5.33333V12Z" fill="currentColor"/>
    </svg>
  )
}
