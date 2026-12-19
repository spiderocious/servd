import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DraftLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 1.33337C13.7015 1.33337 14 1.63185 14 2.00004V4.50471L12.6667 5.83804V2.66671H3.33333V13.3334H12.6667V11.4947L14 10.1614V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V2.00004C2 1.63185 2.29848 1.33337 2.66667 1.33337H13.3333ZM14.5188 5.87178L15.4616 6.81457L10.2761 12L9.33193 11.9986L9.33333 11.0572L14.5188 5.87178ZM8.66667 8.00004V9.33337H5.33333V8.00004H8.66667ZM10.6667 5.33337V6.66671H5.33333V5.33337H10.6667Z" fill="currentColor"/>
    </svg>
  )
}
