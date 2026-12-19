import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SkipForwardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6668 8.44455L3.85173 12.9879C3.69856 13.09 3.4916 13.0487 3.38948 12.8955C3.35298 12.8407 3.3335 12.7764 3.3335 12.7105V3.28959C3.3335 3.10549 3.48274 2.95625 3.66683 2.95625C3.73264 2.95625 3.79698 2.97573 3.85173 3.01223L10.6668 7.55561V3.33341C10.6668 2.96523 10.9653 2.66675 11.3335 2.66675C11.7017 2.66675 12.0002 2.96523 12.0002 3.33341V12.6667C12.0002 13.0349 11.7017 13.3334 11.3335 13.3334C10.9653 13.3334 10.6668 13.0349 10.6668 12.6667V8.44455ZM4.66683 5.1581V10.8421L8.92976 8.00008L4.66683 5.1581Z" fill="currentColor"/>
    </svg>
  )
}
