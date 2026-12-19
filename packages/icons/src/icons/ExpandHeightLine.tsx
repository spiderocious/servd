import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandHeightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4 1.3335H12V2.66683H4V1.3335ZM11.2998 6.3L8 3.00016L4.70182 6.29834L5.64463 7.24116L7.33333 5.55245V10.4472L5.64333 8.75723L4.70052 9.70003L8 13.0002L11.2998 9.70036L10.357 8.7575L8.66667 10.4479V5.55245L10.357 7.24283L11.2998 6.3ZM12 13.3335V14.6668H4V13.3335H12Z" fill="currentColor"/>
    </svg>
  )
}
