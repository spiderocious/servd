import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FiverrFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33337C11.682 1.33337 14.6668 4.31814 14.6668 8.00004C14.6668 11.6819 11.682 14.6667 8.00016 14.6667C4.31826 14.6667 1.3335 11.6819 1.3335 8.00004C1.3335 4.31814 4.31826 1.33337 8.00016 1.33337ZM7.86216 3.85616C6.63368 3.85616 5.805 4.62745 5.80485 5.74157V6.17061H4.8335V7.59897H5.80485V11.4278H7.49043V7.59897H9.1193V11.4278H10.8048V6.17061H7.49043V5.85616C7.49043 5.5133 7.7479 5.28455 8.1193 5.28455H9.1193V3.85616H7.86216Z" fill="currentColor"/>
    </svg>
  )
}
