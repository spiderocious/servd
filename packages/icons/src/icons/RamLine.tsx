import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RamLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.99984 4.66671H13.9998V11.3334H12.6665V10H11.3332V11.3334H9.99984V10H8.6665V11.3334H7.33317V10H5.99984V11.3334H4.6665V10H3.33317V11.3334H1.99984V4.66671ZM1.33317 3.33337C0.964984 3.33337 0.666504 3.63185 0.666504 4.00004V12C0.666504 12.3682 0.964984 12.6667 1.33317 12.6667H14.6665C15.0347 12.6667 15.3332 12.3682 15.3332 12V4.00004C15.3332 3.63185 15.0347 3.33337 14.6665 3.33337H1.33317ZM7.33317 6.00004H3.33317V8.00004H7.33317V6.00004ZM8.6665 6.00004H12.6665V8.00004H8.6665V6.00004Z" fill="currentColor"/>
    </svg>
  )
}
