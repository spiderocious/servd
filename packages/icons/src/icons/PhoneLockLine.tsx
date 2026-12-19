import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PhoneLockLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 1.33337C12.3684 1.33337 12.6668 1.63185 12.6668 2.00004V6.66671H11.3335V2.66671H4.66683V13.3334H8.00016V14.6667H4.00016C3.63198 14.6667 3.3335 14.3682 3.3335 14V2.00004C3.3335 1.63185 3.63198 1.33337 4.00016 1.33337H12.0002ZM12.0002 8.00004C13.1048 8.00004 14.0002 8.89544 14.0002 10V10.6667H14.6668V14C14.6668 14.3682 14.3684 14.6667 14.0002 14.6667H10.0002C9.63196 14.6667 9.3335 14.3682 9.3335 14V10.6667H10.0002V10C10.0002 8.89544 10.8956 8.00004 12.0002 8.00004ZM13.3335 12H10.6668V13.3334H13.3335V12ZM12.0002 9.33337C11.6614 9.33337 11.3335 9.63337 11.3335 10V10.6667H12.6668V10C12.6668 9.63184 12.3684 9.33337 12.0002 9.33337Z" fill="currentColor"/>
    </svg>
  )
}
