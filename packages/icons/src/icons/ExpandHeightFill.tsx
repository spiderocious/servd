import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandHeightFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12 1.3335H4V2.66683H12V1.3335ZM11.2998 6.3L8 3.00016L4.70182 6.29834L7.33333 6.299V9.70023L4.70052 9.70016L8.00033 13.0002L11.3001 9.70036L8.66667 9.7003V6.29934L11.2998 6.3ZM12 13.3335V14.6668H4V13.3335H12Z" fill="currentColor"/>
    </svg>
  )
}
