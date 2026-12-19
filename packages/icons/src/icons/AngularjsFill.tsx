import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AngularjsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00029 1.33337L14.2003 3.54671L13.2546 11.7534L8.00029 14.6667L2.74594 11.7534L1.80029 3.54671L8.00029 1.33337ZM8.00029 2.80671L4.12446 11.5067H5.56957L6.34873 9.56004H9.63856L10.4177 11.5067H11.8628L8.00029 2.80671ZM9.13243 8.36004H6.86816L8.00029 5.63337L9.13243 8.36004Z" fill="currentColor"/>
    </svg>
  )
}
