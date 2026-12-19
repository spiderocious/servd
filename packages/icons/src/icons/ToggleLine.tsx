import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ToggleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33317 4.66683C3.49222 4.66683 1.99984 6.15922 1.99984 8.00016C1.99984 9.8411 3.49222 11.3335 5.33317 11.3335H10.6665C12.5074 11.3335 13.9998 9.8411 13.9998 8.00016C13.9998 6.15922 12.5074 4.66683 10.6665 4.66683H5.33317ZM5.33317 3.3335H10.6665C13.2438 3.3335 15.3332 5.42284 15.3332 8.00016C15.3332 10.5775 13.2438 12.6668 10.6665 12.6668H5.33317C2.75584 12.6668 0.666504 10.5775 0.666504 8.00016C0.666504 5.42284 2.75584 3.3335 5.33317 3.3335ZM5.33317 10.0002C4.2286 10.0002 3.33317 9.10476 3.33317 8.00016C3.33317 6.89556 4.2286 6.00016 5.33317 6.00016C6.43774 6.00016 7.33317 6.89556 7.33317 8.00016C7.33317 9.10476 6.43774 10.0002 5.33317 10.0002Z" fill="currentColor"/>
    </svg>
  )
}
