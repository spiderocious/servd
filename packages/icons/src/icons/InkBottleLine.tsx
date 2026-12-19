import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InkBottleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 5.9978L13.5809 7.16354C13.834 7.26474 14 7.50987 14 7.78247V13.9978C14 14.366 13.7015 14.6645 13.3333 14.6645H2.66667C2.29848 14.6645 2 14.366 2 13.9978V7.78247C2 7.50987 2.16597 7.26474 2.41907 7.16354L5.33333 5.9978H10.6667ZM10.4099 7.33114H5.59011L3.33333 8.23387V13.3311H12.6667V12.6645H5.33333V9.33114H12.6667V8.23387L10.4099 7.33114ZM10.6667 1.9978C11.0349 1.9978 11.3333 2.29628 11.3333 2.66447V5.33114H4.66667V2.66447C4.66667 2.29628 4.96515 1.9978 5.33333 1.9978H10.6667ZM10 3.33114H6V3.9978H10V3.33114Z" fill="currentColor"/>
    </svg>
  )
}
