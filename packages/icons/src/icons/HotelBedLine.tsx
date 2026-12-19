import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HotelBedLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 7.33342V13.3334H13.3335V11.3334H2.66683V13.3334H1.3335V2.66675H2.66683V9.33342H8.00016V4.66675H12.0002C13.4729 4.66675 14.6668 5.86065 14.6668 7.33342ZM13.3335 9.33342V7.33342C13.3335 6.59703 12.7366 6.00008 12.0002 6.00008H9.3335V9.33342H13.3335ZM5.3335 7.33342C5.70168 7.33342 6.00016 7.03495 6.00016 6.66675C6.00016 6.29856 5.70168 6.00008 5.3335 6.00008C4.96531 6.00008 4.66683 6.29856 4.66683 6.66675C4.66683 7.03495 4.96531 7.33342 5.3335 7.33342ZM5.3335 8.66675C4.22893 8.66675 3.3335 7.77135 3.3335 6.66675C3.3335 5.56218 4.22893 4.66675 5.3335 4.66675C6.43806 4.66675 7.3335 5.56218 7.3335 6.66675C7.3335 7.77135 6.43806 8.66675 5.3335 8.66675Z" fill="currentColor"/>
    </svg>
  )
}
