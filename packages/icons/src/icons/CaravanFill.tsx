import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CaravanFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.4479 2C9.8015 2 10.1406 2.14047 10.3907 2.39053L13.6096 5.60947C13.8597 5.85953 14.0002 6.19866 14.0002 6.55229V11.3333H15.3335V12.6667L9.91603 12.6672C9.61983 13.8171 8.5759 14.6667 7.3335 14.6667C6.09112 14.6667 5.04718 13.8171 4.75097 12.6672L2.00016 12.6667C1.63198 12.6667 1.3335 12.3682 1.3335 12V3.33333C1.3335 2.59695 1.93045 2 2.66683 2H9.4479ZM7.3335 10.6667C6.59712 10.6667 6.00016 11.2636 6.00016 12C6.00016 12.7364 6.59712 13.3333 7.3335 13.3333C8.0699 13.3333 8.66683 12.7364 8.66683 12C8.66683 11.2636 8.0699 10.6667 7.3335 10.6667ZM9.3335 4.66667H4.00016V8.66667H9.3335V4.66667ZM8.00016 6V7.33333H5.3335V6H8.00016Z" fill="currentColor"/>
    </svg>
  )
}
