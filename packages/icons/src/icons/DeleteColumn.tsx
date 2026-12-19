import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DeleteColumn({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 2C8.36836 2 8.66683 2.29848 8.66683 2.66667L8.6667 7.99987C9.22383 7.58133 9.91636 7.33333 10.6668 7.33333C12.5078 7.33333 14.0002 8.82573 14.0002 10.6667C14.0002 12.5076 12.5078 14 10.6668 14C9.9789 14 9.33963 13.7916 8.80876 13.4345L8.66683 13.3333C8.66683 13.7015 8.36836 14 8.00016 14H4.00016C3.63198 14 3.3335 13.7015 3.3335 13.3333V2.66667C3.3335 2.29848 3.63198 2 4.00016 2H8.00016ZM7.3335 3.33333H4.66683V12.6667H7.3335V3.33333ZM12.6668 10H8.66683V11.3333H12.6668V10Z" fill="currentColor"/>
    </svg>
  )
}
