import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RemixRunLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.6665 1.33325H9.6665C11.8756 1.33325 13.6665 3.12411 13.6665 5.33325C13.6665 6.79885 12.8783 8.08032 11.7027 8.77692C12.6916 9.50519 13.3332 10.6777 13.3332 11.9999V13.9999H11.9998V11.9999C11.9998 10.5272 10.8059 9.33325 9.33317 9.33325H2.6665V7.99992H9.6665C11.1392 7.99992 12.3332 6.80599 12.3332 5.33325C12.3332 3.86049 11.1392 2.66659 9.6665 2.66659H2.6665V1.33325ZM7.33317 13.9999H2.6665V12.6666H7.33317V13.9999Z" fill="currentColor"/>
    </svg>
  )
}
