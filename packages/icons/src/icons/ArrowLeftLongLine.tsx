import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftLongLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.667 8.66657L14.6671 7.3333H3.8858L6.51894 4.70013L5.57614 3.75732L1.3335 7.99997L5.57614 12.2426L6.51894 11.2998L3.88576 8.66664L14.667 8.66657Z" fill="currentColor"/>
    </svg>
  )
}
