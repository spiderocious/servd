import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileDamageLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6667 6.00004H9.33333V2.66671H3.33333V7.90477L4.33333 8.83337L6.66667 6.33337L8.66667 9.66671L10 8.00004L12 10L10 9.66671L8.66667 11.3334L6.66667 8.66671L4.66667 11L3.33333 10.1667V13.3334H12.6667V6.00004ZM14 5.33337V13.9955C14 14.3668 13.7035 14.6667 13.3377 14.6667H2.66227C2.29663 14.6667 2 14.3707 2 14.0055V1.99457C2 1.63691 2.29913 1.33337 2.66814 1.33337H9.99787L14 5.33337Z" fill="currentColor"/>
    </svg>
  )
}
