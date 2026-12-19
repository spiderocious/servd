import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EmotionAddLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33317C8.25003 1.33317 8.49723 1.34666 8.74043 1.37354L8.59323 2.69906C8.39876 2.67756 8.2009 2.6665 8.00016 2.6665C5.05464 2.6665 2.66683 5.05432 2.66683 7.99984C2.66683 10.9454 5.05464 13.3332 8.00016 13.3332C10.9457 13.3332 13.3335 10.9454 13.3335 7.99984C13.3335 7.7991 13.3224 7.60124 13.301 7.40677L14.6265 7.25957C14.6534 7.50277 14.6668 7.74997 14.6668 7.99984C14.6668 11.6817 11.682 14.6665 8.00016 14.6665C4.31826 14.6665 1.3335 11.6817 1.3335 7.99984C1.3335 4.31794 4.31826 1.33317 8.00016 1.33317ZM10.6668 8.6665C10.6668 10.1392 9.4729 11.3332 8.00016 11.3332C6.5274 11.3332 5.3335 10.1392 5.3335 8.6665H10.6668ZM13.3335 2.6665H15.3335V3.99984H13.3335V5.99984H12.0002V3.99984H10.0002V2.6665H12.0002V0.666504H13.3335V2.6665Z" fill="currentColor"/>
    </svg>
  )
}
