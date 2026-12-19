import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlantFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.9987 1.99992V3.33325C13.9987 5.91058 11.9093 7.99992 9.332 7.99992H8.66533V8.66658H11.9987V13.3333C11.9987 14.0697 11.4017 14.6666 10.6653 14.6666H5.33203C4.59565 14.6666 3.9987 14.0697 3.9987 13.3333V8.66658H7.332V6.66658C7.332 4.08926 9.4214 1.99992 11.9987 1.99992H13.9987ZM3.66536 1.33325C5.35111 1.33325 6.842 2.16749 7.74773 3.44565C7.0684 4.34048 6.66536 5.45647 6.66536 6.66658V7.33325H6.33203C3.5706 7.33325 1.33203 5.09468 1.33203 2.33325V1.33325H3.66536Z" fill="currentColor"/>
    </svg>
  )
}
