import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PriceTag2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00342 4.66649L7.63363 0.913021C7.85756 0.763734 8.1493 0.763734 8.37323 0.913021L14.0034 4.66649V13.9998C14.0034 14.368 13.705 14.6665 13.3368 14.6665H2.67008C2.3019 14.6665 2.00342 14.368 2.00342 13.9998V4.66649ZM8.00343 7.33314C8.73983 7.33314 9.33676 6.73621 9.33676 5.99982C9.33676 5.26344 8.73983 4.66649 8.00343 4.66649C7.26703 4.66649 6.6701 5.26344 6.6701 5.99982C6.6701 6.73621 7.26703 7.33314 8.00343 7.33314ZM5.33675 10.6665V11.9998H10.6701V10.6665H5.33675ZM5.33675 8.66647V9.99981H10.6701V8.66647H5.33675Z" fill="currentColor"/>
    </svg>
  )
}
