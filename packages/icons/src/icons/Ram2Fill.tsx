import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Ram2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.33317 3.33337H14.6665C15.0347 3.33337 15.3332 3.63185 15.3332 4.00004V10C15.3332 10.3682 15.0347 10.6667 14.6665 10.6667V12C14.6665 12.3682 14.368 12.6667 13.9998 12.6667H9.05704L8.39037 12H7.6093L6.94264 12.6667H1.99984C1.63165 12.6667 1.33317 12.3682 1.33317 12V10.6667C0.964984 10.6667 0.666504 10.3682 0.666504 10V4.00004C0.666504 3.63185 0.964984 3.33337 1.33317 3.33337ZM2.6665 10.6667V11.3334H6.39036L7.05704 10.6667H2.6665ZM8.94264 10.6667L9.6093 11.3334H13.3332V10.6667H8.94264ZM4.6665 6.00004H3.33317V8.00004H4.6665V6.00004ZM5.99984 6.00004V8.00004H7.33317V6.00004H5.99984ZM9.99984 6.00004H8.6665V8.00004H9.99984V6.00004ZM11.3332 6.00004V8.00004H12.6665V6.00004H11.3332Z" fill="currentColor"/>
    </svg>
  )
}
