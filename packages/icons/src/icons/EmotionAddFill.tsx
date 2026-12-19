import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EmotionAddFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33317C8.39096 1.33317 8.77363 1.36826 9.14603 1.43278C8.84023 1.99806 8.66683 2.64539 8.66683 3.33317C8.66683 5.54231 10.4577 7.33317 12.6668 7.33317C13.3545 7.33317 14.0014 7.15904 14.5666 6.85337C14.6312 7.22597 14.6668 7.60877 14.6668 7.99984C14.6668 11.6817 11.682 14.6665 8.00016 14.6665C4.31826 14.6665 1.3335 11.6817 1.3335 7.99984C1.3335 4.31794 4.31826 1.33317 8.00016 1.33317ZM5.3335 8.6665C5.3335 10.1392 6.5274 11.3332 8.00016 11.3332C9.4729 11.3332 10.6668 10.1392 10.6668 8.6665H5.3335ZM13.3335 2.6665H15.3335V3.99984H13.3335V5.99984H12.0002V3.99984H10.0002V2.6665H12.0002V0.666504H13.3335V2.6665Z" fill="currentColor"/>
    </svg>
  )
}
