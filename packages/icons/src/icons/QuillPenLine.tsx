import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QuillPenLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.62608 9.35513C4.47147 9.77079 4.34021 10.1553 4.22281 10.5436C4.8623 10.0792 5.62363 9.7844 6.50129 9.67466C8.1768 9.46526 9.66507 8.35893 10.4186 6.96906L9.44807 5.99918L10.3899 5.05604C10.6123 4.83329 10.8347 4.61069 11.0572 4.38825C11.3434 4.10201 11.6667 3.57225 12.0086 2.80986C8.2798 3.38781 5.99656 5.67091 4.62608 9.35513ZM11.3333 5.99819L12 6.66439C11.3333 8.66439 9.33333 10.6644 6.66667 10.9977C4.88764 11.2201 3.77614 12.4423 3.33216 14.6644H2C2.66667 10.6644 4 1.33105 14 1.33105C13.3339 3.32927 12.6679 4.66201 12.0018 5.32927C11.7775 5.55359 11.5554 5.77581 11.3333 5.99819Z" fill="currentColor"/>
    </svg>
  )
}
