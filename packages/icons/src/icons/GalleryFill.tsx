import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GalleryFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.6062 12.6667C11.0888 11.0675 10.0884 10.0765 8.76243 8.93201C10.016 7.93148 11.6049 7.33341 13.3335 7.33341V2.00008H14.0056C14.3708 2.00008 14.6668 2.29671 14.6668 2.66235V13.3378C14.6668 13.7035 14.3633 14.0001 14.0056 14.0001H1.9947C1.62953 14.0001 1.3335 13.7035 1.3335 13.3378V2.66235C1.3335 2.29659 1.63704 2.00008 1.9947 2.00008H4.00016V0.666748H5.3335V3.33341H2.66683V8.00008C6.14693 8.00008 9.10803 9.64115 10.2086 12.6667H11.6062ZM12.0002 0.666748V3.33341H6.66683V2.00008H10.6668V0.666748H12.0002ZM11.0002 6.66675C10.4479 6.66675 10.0002 6.21903 10.0002 5.66675C10.0002 5.11446 10.4479 4.66675 11.0002 4.66675C11.5524 4.66675 12.0002 5.11446 12.0002 5.66675C12.0002 6.21903 11.5524 6.66675 11.0002 6.66675Z" fill="currentColor"/>
    </svg>
  )
}
