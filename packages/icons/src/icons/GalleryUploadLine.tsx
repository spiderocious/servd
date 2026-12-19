import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GalleryUploadLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.3335 0.666748V3.33341H2.66683V12.6667H13.3335V2.00008H14.0056C14.3708 2.00008 14.6668 2.29671 14.6668 2.66235V13.3378C14.6668 13.7035 14.3633 14.0001 14.0056 14.0001H1.9947C1.62953 14.0001 1.3335 13.7035 1.3335 13.3378V2.66235C1.3335 2.29659 1.63704 2.00008 1.9947 2.00008H4.00016V0.666748H5.3335ZM8.00016 5.33341L10.6668 8.00008H8.66683V10.6667H7.3335V8.00008H5.3335L8.00016 5.33341ZM12.0002 0.666748V3.33341H6.66683V2.00008H10.6668V0.666748H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
