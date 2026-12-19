import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function WebcamFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 14.0001V13.2861C5.07197 12.9627 3.3335 11.0177 3.3335 8.66675V5.33342C3.3335 2.75609 5.42284 0.666748 8.00016 0.666748C10.5775 0.666748 12.6668 2.75609 12.6668 5.33342V8.66675C12.6668 11.0177 10.9284 12.9627 8.66683 13.2861V14.0001H11.3335V15.3334H4.66683V14.0001H7.3335ZM8.00016 6.00008C7.63196 6.00008 7.3335 5.7016 7.3335 5.33342C7.3335 4.96523 7.63196 4.66675 8.00016 4.66675C8.36836 4.66675 8.66683 4.96523 8.66683 5.33342C8.66683 5.7016 8.36836 6.00008 8.00016 6.00008ZM8.00016 7.33342C9.10476 7.33342 10.0002 6.43798 10.0002 5.33342C10.0002 4.22885 9.10476 3.33341 8.00016 3.33341C6.89556 3.33341 6.00016 4.22885 6.00016 5.33342C6.00016 6.43798 6.89556 7.33342 8.00016 7.33342Z" fill="currentColor"/>
    </svg>
  )
}
