import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DragMoveLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.3335L10.8286 4.16192L9.88576 5.10473L8.00016 3.21912L6.11454 5.10473L5.17174 4.16192L8.00016 1.3335ZM1.3335 8.00016L4.16192 5.17174L5.10473 6.11454L3.21912 8.00016L5.10473 9.88576L4.16192 10.8286L1.3335 8.00016ZM14.6668 8.00016L11.8384 10.8286L10.8956 9.88576L12.7812 8.00016L10.8956 6.11454L11.8384 5.17174L14.6668 8.00016ZM8.00016 9.3335C7.26376 9.3335 6.66683 8.73656 6.66683 8.00016C6.66683 7.26376 7.26376 6.66683 8.00016 6.66683C8.73656 6.66683 9.3335 7.26376 9.3335 8.00016C9.3335 8.73656 8.73656 9.3335 8.00016 9.3335ZM8.00016 14.6668L5.17174 11.8384L6.11454 10.8956L8.00016 12.7812L9.88576 10.8956L10.8286 11.8384L8.00016 14.6668Z" fill="currentColor"/>
    </svg>
  )
}
