import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Game2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.6665 2.66671H5.99984V4.00004H9.99984V2.66671H11.3332V1.33337H12.6665V4.00004H11.3332V5.33337H12.6665V6.66671H15.3332V10.6667H13.9998V8.00004H13.3332V12H11.3332V13.3334H12.6665V14.6667H9.99984V12H5.99984V14.6667H3.33317V13.3334H4.6665V12H2.6665V8.00004H1.99984V10.6667H0.666504V6.66671H3.33317V5.33337H4.6665V4.00004H3.33317V1.33337H4.6665V2.66671ZM5.99984 6.66671H4.6665V8.00004H3.99984V10.6667H11.9998V8.00004H11.3332V6.66671H9.99984V5.33337H5.99984V6.66671ZM7.33317 9.33337H5.99984V7.33337H7.33317V9.33337ZM9.99984 9.33337H8.6665V7.33337H9.99984V9.33337Z" fill="currentColor"/>
    </svg>
  )
}
