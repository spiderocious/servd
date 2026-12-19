import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InfraredThermometerLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 1.33337V7.33337H11.9993L12 8.00004C12 9.47277 10.8061 10.6667 9.33333 10.6667H8.414L8.0056 12.7409L8.6128 13.6216C8.8218 13.9248 8.74547 14.3399 8.44233 14.5489C8.33107 14.6256 8.19913 14.6667 8.06393 14.6667H2L3.54191 7.98417L2 7.33337L4.66667 1.33337H14ZM12.6667 2.66671H5.53317L3.77023 6.63331L5.09313 7.19164L3.67601 13.3334H6.79453L6.58881 13.035L7.9736 6.00004H12.6667V2.66671ZM10.666 7.33337H9.07007L8.676 9.33337H9.33333C10.0697 9.33337 10.6667 8.73644 10.6667 8.00004L10.666 7.33337Z" fill="currentColor"/>
    </svg>
  )
}
