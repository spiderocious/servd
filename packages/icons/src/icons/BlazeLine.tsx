import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BlazeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6668 5.99984C13.1113 6.7069 13.3335 7.59577 13.3335 8.6665C13.3335 10.6665 11.0002 11.3332 10.0002 14.6665C9.5557 14.2834 9.3335 13.7279 9.3335 12.9998C9.3335 10.6786 12.6668 9.47324 12.6668 5.99984ZM9.66683 3.33317C10.1113 4.15878 10.3335 5.04767 10.3335 5.99984C10.3335 9.33317 6.3335 9.99984 7.66683 14.6665C6.55572 13.8926 6.00016 12.7816 6.00016 11.3332C6.00016 9.1165 9.66683 7.33317 9.66683 3.33317ZM6.66683 0.666504C7.1113 1.55539 7.3335 2.55539 7.3335 3.6665C7.3335 7.6665 1.3335 8.6665 5.3335 14.6665C3.66683 14.3332 2.3335 12.6665 2.3335 10.6665C2.3335 6.33317 6.66683 5.6665 6.66683 0.666504Z" fill="currentColor"/>
    </svg>
  )
}
