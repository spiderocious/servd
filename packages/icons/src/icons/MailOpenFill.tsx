import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailOpenFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.49538 4.56945L7.65983 0.872286C7.87096 0.745653 8.13476 0.7457 8.34583 0.872406L14.505 4.56944C14.6054 4.62969 14.6668 4.73817 14.6668 4.85524V13.3332C14.6668 13.7014 14.3684 13.9999 14.0002 13.9999H2.00016C1.63198 13.9999 1.3335 13.7014 1.3335 13.3332V4.85532C1.3335 4.73821 1.39495 4.62969 1.49538 4.56945ZM12.2306 5.49577L8.04056 9.12182L3.76498 5.49168L2.90202 6.50809L8.0489 10.878L13.1031 6.50399L12.2306 5.49577Z" fill="currentColor"/>
    </svg>
  )
}
