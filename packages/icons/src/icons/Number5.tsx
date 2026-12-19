import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Number5({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 1.33333V2.66666H6.20032L5.74908 6.9632C6.40516 6.56354 7.17576 6.33333 8.00023 6.33333C10.3934 6.33333 12.3336 8.2734 12.3336 10.6667C12.3336 13.0599 10.3934 15 8.00023 15C5.96972 15 4.26542 13.6035 3.79541 11.7185L5.08917 11.3948C5.41454 12.6998 6.59446 13.6667 8.00023 13.6667C9.65703 13.6667 11.0002 12.3235 11.0002 10.6667C11.0002 9.0098 9.65703 7.66666 8.00023 7.66666C6.65205 7.66666 5.81508 8.09266 5.36006 8.68619L4.31008 7.89866L5.0002 1.33333H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
