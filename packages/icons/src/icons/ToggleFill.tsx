import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ToggleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33317 3.3335H10.6665C13.2438 3.3335 15.3332 5.42284 15.3332 8.00016C15.3332 10.5775 13.2438 12.6668 10.6665 12.6668H5.33317C2.75584 12.6668 0.666504 10.5775 0.666504 8.00016C0.666504 5.42284 2.75584 3.3335 5.33317 3.3335ZM10.6665 10.0002C11.7711 10.0002 12.6665 9.10476 12.6665 8.00016C12.6665 6.89556 11.7711 6.00016 10.6665 6.00016C9.5619 6.00016 8.6665 6.89556 8.6665 8.00016C8.6665 9.10476 9.5619 10.0002 10.6665 10.0002Z" fill="currentColor"/>
    </svg>
  )
}
