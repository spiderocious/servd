import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function OpenArmLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0004 11.3335V14.6668H10.6671V11.3335C10.6671 8.36596 12.4298 5.81015 14.9652 4.65584L15.517 5.86996C13.4426 6.81436 12.0004 8.90556 12.0004 11.3335ZM5.3338 11.3335V14.6668H4.00046V11.3335C4.00046 8.90556 2.55832 6.81436 0.483887 5.86996L1.03576 4.65584C3.57117 5.81015 5.3338 8.36596 5.3338 11.3335ZM8.00043 8.00016C6.15951 8.00016 4.66713 6.50778 4.66713 4.66683C4.66713 2.82588 6.15951 1.3335 8.00043 1.3335C9.84143 1.3335 11.3338 2.82588 11.3338 4.66683C11.3338 6.50778 9.84143 8.00016 8.00043 8.00016ZM8.00043 6.66683C9.10503 6.66683 10.0004 5.7714 10.0004 4.66683C10.0004 3.56226 9.10503 2.66683 8.00043 2.66683C6.8959 2.66683 6.00046 3.56226 6.00046 4.66683C6.00046 5.7714 6.8959 6.66683 8.00043 6.66683Z" fill="currentColor"/>
    </svg>
  )
}
