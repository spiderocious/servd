import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UploadCloud2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 8.3907L10.8282 11.2191L9.88544 12.1619L8.6665 10.9435V14.6668H7.33317V10.9422L6.11422 12.1619L5.17141 11.2191L7.99984 8.3907ZM7.99984 1.3335C10.3954 1.3335 12.3694 3.13857 12.6359 5.4628C14.1904 5.88786 15.3332 7.31056 15.3332 9.00016C15.3332 10.9127 13.8689 12.4832 12.0002 12.6519L11.9998 11.3335C11.9998 9.12436 10.209 7.3335 7.99984 7.3335C5.8409 7.3335 4.08146 9.0439 4.0026 11.1836L3.99984 11.3335L4.0001 12.6519C2.13114 12.4836 0.666504 10.913 0.666504 9.00016C0.666504 7.31056 1.80933 5.88786 3.36416 5.4629C3.63024 3.13857 5.60424 1.3335 7.99984 1.3335Z" fill="currentColor"/>
    </svg>
  )
}
