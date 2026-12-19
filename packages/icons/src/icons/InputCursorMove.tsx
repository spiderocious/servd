import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InputCursorMove({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33317 14V12.6667H7.33317V3.33333H5.33317V2H10.6665V3.33333H8.6665V12.6667H10.6665V14H5.33317ZM12.0334 4.70017L15.3332 8L12.0334 11.2998L11.0905 10.357L13.4476 8L11.0905 5.64298L12.0334 4.70017ZM3.96634 4.70017L4.90914 5.64298L2.55212 8L4.90914 10.357L3.96634 11.2998L0.666504 8L3.96634 4.70017Z" fill="currentColor"/>
    </svg>
  )
}
