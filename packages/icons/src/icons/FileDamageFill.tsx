import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileDamageFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 9.33337L4.66667 11L6.66667 8.66671L8.66667 11.3334L10 9.66671L12 10L10 8.00004L8.66667 9.66671L6.66667 6.33337L4.33333 8.83337L2 6.66671V1.99457C2 1.63691 2.29796 1.33337 2.66551 1.33337H9.33333V5.33337C9.33333 5.70156 9.6318 6.00004 10 6.00004H14V13.995C14 14.3674 13.7035 14.6667 13.3377 14.6667H2.66227C2.29663 14.6667 2 14.3707 2 14.0055V9.33337ZM14 4.66671H10.6667V1.33549L14 4.66671Z" fill="currentColor"/>
    </svg>
  )
}
