import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PhoneLockFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 1.33337C12.3684 1.33337 12.6668 1.63185 12.6668 2.00004L12.6676 6.73357C12.452 6.68971 12.2288 6.66671 12.0002 6.66671C10.3876 6.66671 9.04243 7.81184 8.73356 9.33324L8.00016 9.33337V14.6667H4.00016C3.63198 14.6667 3.3335 14.3682 3.3335 14V2.00004C3.3335 1.63185 3.63198 1.33337 4.00016 1.33337H12.0002ZM12.0002 8.00004C13.1048 8.00004 14.0002 8.89544 14.0002 10V10.6667H14.6668V14C14.6668 14.3682 14.3684 14.6667 14.0002 14.6667H10.0002C9.63196 14.6667 9.3335 14.3682 9.3335 14V10.6667H10.0002V10C10.0002 8.89544 10.8956 8.00004 12.0002 8.00004ZM12.0002 9.33337C11.6583 9.33337 11.3335 9.63337 11.3335 10V10.6667H12.6668V10C12.6668 9.63184 12.3684 9.33337 12.0002 9.33337Z" fill="currentColor"/>
    </svg>
  )
}
