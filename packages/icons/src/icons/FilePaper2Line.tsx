import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FilePaper2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3332 1.33337C14.4378 1.33337 15.3332 2.22881 15.3332 3.33337V4.66671H13.9998V12.6667C13.9998 13.7713 13.1044 14.6667 11.9998 14.6667H2.6665C1.56194 14.6667 0.666504 13.7713 0.666504 12.6667V11.3334H11.3332V12.6667C11.3332 13.0086 11.5905 13.2904 11.9221 13.3289L11.9998 13.3334C12.3417 13.3334 12.6235 13.076 12.662 12.7444L12.6665 12.6667V2.66671H3.99984C3.65794 2.66671 3.37616 2.92407 3.33766 3.25563L3.33317 3.33337V10H1.99984V3.33337C1.99984 2.22881 2.89527 1.33337 3.99984 1.33337H13.3332Z" fill="currentColor"/>
    </svg>
  )
}
