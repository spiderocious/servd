import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Number2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6668 5C10.6668 3.52724 9.47293 2.33333 8.00013 2.33333C6.5274 2.33333 5.33349 3.52724 5.33349 5H4.00016C4.00016 2.79086 5.79102 1 8.00013 1C10.2093 1 12.0001 2.79086 12.0001 5C12.0001 5.95395 11.6662 6.82987 11.1089 7.51733L6.22933 13.3327L12.0001 13.3333V14.6667H4.00016L4 13.9154L10.0428 6.714C10.4323 6.25063 10.6668 5.6527 10.6668 5Z" fill="currentColor"/>
    </svg>
  )
}
