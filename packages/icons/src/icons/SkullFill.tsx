import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SkullFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 12.0002V14.0002C12.0002 14.3684 11.7017 14.6668 11.3335 14.6668H4.66683C4.29864 14.6668 4.00016 14.3684 4.00016 14.0002V12.0002H2.00016C1.63198 12.0002 1.3335 11.7017 1.3335 11.3335V8.00016C1.3335 4.31826 4.31826 1.3335 8.00016 1.3335C11.682 1.3335 14.6668 4.31826 14.6668 8.00016V11.3335C14.6668 11.7017 14.3684 12.0002 14.0002 12.0002H12.0002ZM5.00016 9.3335C5.55245 9.3335 6.00016 8.88576 6.00016 8.3335C6.00016 7.78123 5.55245 7.3335 5.00016 7.3335C4.44788 7.3335 4.00016 7.78123 4.00016 8.3335C4.00016 8.88576 4.44788 9.3335 5.00016 9.3335ZM11.0002 9.3335C11.5524 9.3335 12.0002 8.88576 12.0002 8.3335C12.0002 7.78123 11.5524 7.3335 11.0002 7.3335C10.4479 7.3335 10.0002 7.78123 10.0002 8.3335C10.0002 8.88576 10.4479 9.3335 11.0002 9.3335Z" fill="currentColor"/>
    </svg>
  )
}
