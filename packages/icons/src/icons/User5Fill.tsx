import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function User5Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.92609 11.0259C3.55913 10.0602 2.6665 8.46776 2.6665 6.66683C2.6665 3.72131 5.05432 1.3335 7.99984 1.3335C10.9454 1.3335 13.3332 3.72131 13.3332 6.66683C13.3332 8.46776 12.4406 10.0602 11.0736 11.0259L12.4622 14.1999C12.536 14.3686 12.4591 14.5651 12.2904 14.6389C12.2483 14.6573 12.2028 14.6668 12.1568 14.6668H3.84284C3.65875 14.6668 3.50951 14.5176 3.50951 14.3335C3.50951 14.2875 3.51902 14.242 3.53746 14.1999L4.92609 11.0259ZM5.41218 7.31376C5.70128 8.4739 6.75017 9.3335 7.99984 9.3335C9.2495 9.3335 10.2984 8.4739 10.5875 7.31376L9.29364 6.9903C9.1491 7.57036 8.62464 8.00016 7.99984 8.00016C7.37504 8.00016 6.85057 7.57036 6.70604 6.9903L5.41218 7.31376Z" fill="currentColor"/>
    </svg>
  )
}
