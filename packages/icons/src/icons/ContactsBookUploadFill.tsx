import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContactsBookUploadFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66667 1.33337V14.6667H2V1.33337H4.66667ZM12.6699 1.33337C13.4045 1.33337 14 1.93218 14 2.66057V13.3395C14 14.0725 13.4049 14.6667 12.6699 14.6667H6V1.33337H12.6699ZM10 5.33337L7.33333 8.00004H9.33333V10.6667H10.6667V8.00004H12.6667L10 5.33337ZM16 8.00004V10.6667H14.6667V8.00004H16ZM16 4.00004V6.66671H14.6667V4.00004H16Z" fill="currentColor"/>
    </svg>
  )
}
