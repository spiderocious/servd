import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlantLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.9987 1.33325C5.79155 1.33325 7.34827 2.34427 8.1298 3.82728C8.91467 2.7216 10.2057 1.99992 11.6653 1.99992H13.9987V3.66659C13.9987 6.05982 12.0586 7.99992 9.66533 7.99992H8.66533V8.66658H11.9987V13.3333C11.9987 14.0697 11.4017 14.6666 10.6653 14.6666H5.33203C4.59565 14.6666 3.9987 14.0697 3.9987 13.3333V8.66658H7.332V7.33325H5.9987C3.42136 7.33325 1.33203 5.24391 1.33203 2.66659V1.33325H3.9987ZM10.6653 9.99992H5.33203V13.3333H10.6653V9.99992ZM12.6653 3.33325H11.6653C10.0085 3.33325 8.66533 4.6764 8.66533 6.33325V6.66658H9.66533C11.3222 6.66658 12.6653 5.32344 12.6653 3.66659V3.33325ZM3.9987 2.66659H2.66536C2.66536 4.50753 4.15774 5.99992 5.9987 5.99992H7.332C7.332 4.15897 5.83964 2.66659 3.9987 2.66659Z" fill="currentColor"/>
    </svg>
  )
}
