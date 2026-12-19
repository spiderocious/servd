import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RestTimeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 4.00004V5.33337C5.12419 5.33337 3.33333 7.12424 3.33333 9.33337C3.33333 11.5425 5.12419 13.3334 7.33333 13.3334C9.49227 13.3334 11.2517 11.623 11.3306 9.48331L11.3333 9.33337H12.6667C12.6667 12.2789 10.2789 14.6667 7.33333 14.6667C4.38781 14.6667 2 12.2789 2 9.33337C2 6.44343 4.38667 4.00004 7.33333 4.00004ZM14 1.33337V2.66671L10.4484 6.66671H14V8.00004H8.66667V6.66671L12.2171 2.66671H8.66667V1.33337H14Z" fill="currentColor"/>
    </svg>
  )
}
