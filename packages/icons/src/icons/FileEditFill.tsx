import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileEditFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 10.1618V14.0055C14 14.3707 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3674 2 13.995V6.00004H6C6.36819 6.00004 6.66667 5.70156 6.66667 5.33337V1.33337H13.3345C13.7021 1.33337 14 1.63691 14 1.99457V4.50495L8.0008 10.5042L7.99667 13.33L10.8276 13.3342L14 10.1618ZM14.5188 5.87178L15.4616 6.81457L10.2761 12L9.33193 11.9986L9.33333 11.0572L14.5188 5.87178ZM2 4.66671L5.33333 1.33549V4.66671H2Z" fill="currentColor"/>
    </svg>
  )
}
