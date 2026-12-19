import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Formula({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66667 1.33334C5.19391 1.33334 4 2.52725 4 4.00001V6.00001H2V7.33334H4V12C4 12.7364 3.40305 13.3333 2.66667 13.3333H2V14.6667H2.66667C4.13943 14.6667 5.33333 13.4727 5.33333 12V7.33334H7.33333V6.00001H5.33333V4.00001C5.33333 3.26363 5.93029 2.66668 6.66667 2.66668H7.33333V1.33334H6.66667ZM10.1348 11.3314L7.92713 14H9.6576L11 12.3773L12.3425 14H14.0729L11.8653 11.3314L14.0697 8.66668H12.3393L11 10.2855L9.6608 8.66668H7.93033L10.1348 11.3314Z" fill="currentColor"/>
    </svg>
  )
}
