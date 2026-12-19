import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerUpRightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33309 6.66685L3.33301 12.6668H4.66634L4.66641 8.00019L11.4476 8.00012L8.8145 10.6333L9.7573 11.5761L13.9999 7.33345L9.7573 3.09082L8.8145 4.03363L11.4476 6.66679L3.33309 6.66685Z" fill="currentColor"/>
    </svg>
  )
}
