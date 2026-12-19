import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CalendarCloseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.00016 2.00008V0.666748H4.66683V2.00008H2.00016C1.63198 2.00008 1.3335 2.29856 1.3335 2.66675V13.3334C1.3335 13.7016 1.63198 14.0001 2.00016 14.0001H14.0002C14.3684 14.0001 14.6668 13.7016 14.6668 13.3334V2.66675C14.6668 2.29856 14.3684 2.00008 14.0002 2.00008H11.3335V0.666748H10.0002V2.00008H6.00016ZM2.66683 6.66675H13.3335V12.6667H2.66683V6.66675ZM2.66683 3.33341H4.66683V4.00008H6.00016V3.33341H10.0002V4.00008H11.3335V3.33341H13.3335V5.33342H2.66683V3.33341ZM6.58591 7.30968L8.00016 8.72395L9.4143 7.30968L10.3572 8.25242L8.94296 9.66681L10.3571 11.0809L9.41436 12.0237L8.00016 10.6096L6.58586 12.0237L5.64311 11.0808L7.0573 9.66681L5.64307 8.25242L6.58591 7.30968Z" fill="currentColor"/>
    </svg>
  )
}
