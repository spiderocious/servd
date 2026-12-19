import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Number6({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.92384 1.33333L6.9653 6.4576C7.29677 6.37639 7.6433 6.33333 7.99984 6.33333C10.3931 6.33333 12.3332 8.2734 12.3332 10.6667C12.3332 13.0599 10.3931 15 7.99984 15C5.6066 15 3.6665 13.0599 3.6665 10.6667C3.6665 9.86326 3.88512 9.111 4.26611 8.466L8.38384 1.33333H9.92384ZM7.99984 7.66666C6.34298 7.66666 4.99984 9.0098 4.99984 10.6667C4.99984 12.3235 6.34298 13.6667 7.99984 13.6667C9.6567 13.6667 10.9998 12.3235 10.9998 10.6667C10.9998 9.0098 9.6567 7.66666 7.99984 7.66666Z" fill="currentColor"/>
    </svg>
  )
}
