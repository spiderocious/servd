import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlickrFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33317 7.99996C7.33317 9.84096 5.84081 11.3333 3.99982 11.3333C2.15883 11.3333 0.666504 9.84096 0.666504 7.99996C0.666504 6.15929 2.15883 4.66663 3.99982 4.66663C5.84081 4.66663 7.33317 6.15929 7.33317 7.99996ZM15.3332 7.99996C15.3332 9.84096 13.8408 11.3333 11.9998 11.3333C10.1588 11.3333 8.6665 9.84096 8.6665 7.99996C8.6665 6.15929 10.1588 4.66663 11.9998 4.66663C13.8408 4.66663 15.3332 6.15929 15.3332 7.99996Z" fill="currentColor"/>
    </svg>
  )
}
