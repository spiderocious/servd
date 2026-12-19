import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UmbrellaLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66533 1.36633C12.0343 1.70081 14.6653 4.54318 14.6653 8.00008V8.66675H8.66533V12.6667C8.66533 13.4031 9.26233 14.0001 9.99866 14.0001C10.7351 14.0001 11.332 13.4031 11.332 12.6667V12.0001H12.6653V12.6667C12.6653 14.1395 11.4715 15.3334 9.99866 15.3334C8.52593 15.3334 7.332 14.1395 7.332 12.6667V8.66675H1.33203V8.00008C1.33203 4.54318 3.96314 1.70081 7.332 1.36633V1.33341C7.332 0.965228 7.63053 0.666748 7.99866 0.666748C8.36686 0.666748 8.66533 0.965228 8.66533 1.33341V1.36633ZM13.2908 7.33342C12.9627 4.70254 10.7185 2.66675 7.99866 2.66675C5.27895 2.66675 3.03469 4.70254 2.70662 7.33342H13.2908Z" fill="currentColor"/>
    </svg>
  )
}
