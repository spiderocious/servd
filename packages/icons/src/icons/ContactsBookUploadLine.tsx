import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContactsBookUploadLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6699 1.33337C13.4045 1.33337 14 1.93218 14 2.66057V13.3395C14 14.0725 13.4049 14.6667 12.6699 14.6667H2V1.33337H12.6699ZM4.66667 2.66671H3.33333V13.3334H4.66667V2.66671ZM12.6667 2.66671H6V13.3334H12.6667V2.66671ZM9.33333 5.33337L12 8.00004H10V10.6667H8.66667V8.00004H6.66667L9.33333 5.33337ZM16 8.00004V10.6667H14.6667V8.00004H16ZM16 4.00004V6.66671H14.6667V4.00004H16Z" fill="currentColor"/>
    </svg>
  )
}
