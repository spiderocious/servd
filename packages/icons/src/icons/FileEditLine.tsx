import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileEditLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 4.50495L12.6667 5.83828V2.66671H6.66667V6.00004H3.33333V13.3334H12.6667V11.4951L14 10.1618V14.0055C14 14.3707 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3668 2 13.9955V5.33337L6.00213 1.33337H13.3319C13.7009 1.33337 14 1.63691 14 1.99457V4.50495ZM14.5188 5.87178L15.4616 6.81457L10.2761 12L9.33193 11.9986L9.33333 11.0572L14.5188 5.87178Z" fill="currentColor"/>
    </svg>
  )
}
