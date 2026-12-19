import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QuillPenFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 1.33105C4 1.33105 2.66667 10.6644 2 14.6644C2.44445 14.6644 2.8885 14.6644 3.33216 14.6644C3.77614 12.4423 4.88764 11.2201 6.66667 10.9977C9.33333 10.6644 11.3333 8.33106 12 6.33105L11 5.66439C11.2222 5.44217 11.4445 5.21994 11.6667 4.99772C12.3333 4.33105 13.0028 3.33105 14 1.33105Z" fill="currentColor"/>
    </svg>
  )
}
