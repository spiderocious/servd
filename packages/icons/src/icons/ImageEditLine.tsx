import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ImageEditLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 2C13.7015 2 14 2.29848 14 2.66667V3.838L12.6667 5.17133V3.33333H3.33333V8.73333L6 6.067L8.88533 8.95267L7.94213 9.8948L6 7.9526L3.33333 10.6187V12.6667H10.3553L10.8276 12.6675L11.7133 11.7807L12.5997 12.6667H12.6667V10.828L14 9.49467V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.3 14 2 13.7 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2H13.3333ZM14.5188 5.20507L15.4616 6.14789L10.2761 11.3333L9.33193 11.3319L9.33333 10.3905L14.5188 5.20507ZM10.3333 4.66667C10.8856 4.66667 11.3333 5.11438 11.3333 5.66667C11.3333 6.21895 10.8856 6.66667 10.3333 6.66667C9.78107 6.66667 9.33333 6.21895 9.33333 5.66667C9.33333 5.11438 9.78107 4.66667 10.3333 4.66667Z" fill="currentColor"/>
    </svg>
  )
}
