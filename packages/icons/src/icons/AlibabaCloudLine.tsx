import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlibabaCloudLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33317 3.33337C1.86041 3.33337 0.666504 4.52728 0.666504 6.00004V10C0.666504 11.4728 1.86041 12.6667 3.33317 12.6667H5.99984L5.33317 11.3334H3.33317C2.59679 11.3334 1.99984 10.7364 1.99984 10V6.00004C1.99984 5.26366 2.59679 4.66671 3.33317 4.66671H5.33317L5.99984 3.33337H3.33317ZM10.6665 4.66671H12.6665C13.4029 4.66671 13.9998 5.26366 13.9998 6.00004V10C13.9998 10.7364 13.4029 11.3334 12.6665 11.3334H10.6665L9.99984 12.6667H12.6665C14.1392 12.6667 15.3332 11.4728 15.3332 10V6.00004C15.3332 4.52728 14.1392 3.33337 12.6665 3.33337H9.99984L10.6665 4.66671ZM5.33317 8.66671H10.6665V7.33337H5.33317V8.66671Z" fill="currentColor"/>
    </svg>
  )
}
