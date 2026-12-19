import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FilePaperLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3332 11.3334V12.6667C11.3332 13.0349 11.6316 13.3334 11.9998 13.3334C12.368 13.3334 12.6665 13.0349 12.6665 12.6667V2.66671H3.33317V10H1.99984V2.00004C1.99984 1.63185 2.29832 1.33337 2.6665 1.33337H13.3332C13.7014 1.33337 13.9998 1.63185 13.9998 2.00004V12.6667C13.9998 13.7713 13.1044 14.6667 11.9998 14.6667H2.6665C1.56194 14.6667 0.666504 13.7713 0.666504 12.6667V11.3334H11.3332Z" fill="currentColor"/>
    </svg>
  )
}
