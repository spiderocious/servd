import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DragMove2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 7.3335V5.3335L14.6668 8.00016L12.0002 10.6668V8.66683H8.66683V12.0002H10.6668L8.00016 14.6668L5.3335 12.0002H7.3335V8.66683H4.00016V10.6668L1.3335 8.00016L4.00016 5.3335V7.3335H7.3335V4.00016H5.3335L8.00016 1.3335L10.6668 4.00016H8.66683V7.3335H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
