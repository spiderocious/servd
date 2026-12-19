import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PriceTag2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00342 4.66649L7.63363 0.913021C7.85756 0.763734 8.1493 0.763734 8.37323 0.913021L14.0034 4.66649V13.9998C14.0034 14.368 13.705 14.6665 13.3368 14.6665H2.67008C2.3019 14.6665 2.00342 14.368 2.00342 13.9998V4.66649ZM3.33675 5.38007V13.3331H12.6701V5.38007L8.00343 2.26895L3.33675 5.38007ZM5.33675 10.6665H10.6701V11.9998H5.33675V10.6665ZM5.33675 8.66647H10.6701V9.99981H5.33675V8.66647ZM8.00343 7.33314C7.26703 7.33314 6.6701 6.73621 6.6701 5.99982C6.6701 5.26344 7.26703 4.66649 8.00343 4.66649C8.73983 4.66649 9.33676 5.26344 9.33676 5.99982C9.33676 6.73621 8.73983 7.33314 8.00343 7.33314Z" fill="currentColor"/>
    </svg>
  )
}
