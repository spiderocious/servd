import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BlazeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.3335 5.99984C13.0002 6.7069 13.3335 7.59577 13.3335 8.6665C13.3335 10.9774 10.8668 11.5172 9.66683 14.6665C9.22236 14.2834 9.00016 13.7279 9.00016 12.9998C9.00016 10.6786 12.3335 9.47324 12.3335 5.99984ZM9.66683 3.33317C10.4668 4.15878 10.8668 5.04767 10.8668 5.99984C10.8668 9.3007 6.83696 9.79437 7.66683 14.6665C6.55572 13.8926 6.00016 12.7816 6.00016 11.3332C6.00016 9.1165 9.66683 7.33317 9.66683 3.33317ZM6.66683 0.666504C7.5557 1.77762 8.00016 2.77762 8.00016 3.6665C8.00016 7.83317 2.3335 9.1477 5.3335 14.6665C3.58918 14.28 2.3335 12.6665 2.3335 10.6665C2.3335 6.33317 6.66683 5.6665 6.66683 0.666504Z" fill="currentColor"/>
    </svg>
  )
}
