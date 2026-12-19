import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LungsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.66683 3.66671C6.60791 3.9804 7.03236 5.10591 7.21803 6.34872L4.20273 8.08937L4.8694 9.24404L7.34283 7.81651C7.37336 8.71931 7.3335 9.53904 7.3335 10C7.3335 12 6.66683 14 4.00016 14C1.3335 14 1.3335 14 1.3335 11.3334C1.3335 6.33337 3.6672 3.00016 5.66683 3.66671ZM14.6676 11.3334L14.6675 11.624C14.6639 14 14.567 14 12.001 14C9.3343 14 8.6677 12 8.6677 10C8.6677 9.53911 8.62783 8.71971 8.6583 7.81717L11.131 9.24404L11.7976 8.08937L8.78303 6.34939C8.96863 5.10632 9.3931 3.98045 10.3344 3.66671C12.334 3.00016 14.6676 6.33337 14.6676 11.3334ZM8.66683 1.33337V7.33337H7.3335V1.33337H8.66683Z" fill="currentColor"/>
    </svg>
  )
}
