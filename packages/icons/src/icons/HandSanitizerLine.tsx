import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HandSanitizerLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 1.33337V2.66671L8.6668 2.66604V4.00004H10.6668V5.33337C12.1395 5.33337 13.3335 6.52728 13.3335 8.00004V13.3334C13.3335 14.0698 12.7365 14.6667 12.0001 14.6667H4.00013C3.26375 14.6667 2.6668 14.0698 2.6668 13.3334V8.00004C2.6668 6.52728 3.8607 5.33337 5.33346 5.33337V4.00004H7.33346V2.66604L5.00013 2.66671C4.58013 2.66671 4.0868 2.99337 3.53346 3.73337L2.4668 2.93337C3.2468 1.89337 4.0868 1.33337 5.00013 1.33337H11.3335ZM10.6668 6.66671H5.33346C4.59708 6.66671 4.00013 7.26364 4.00013 8.00004V13.3334H12.0001V8.00004C12.0001 7.26364 11.4032 6.66671 10.6668 6.66671ZM8.6668 8.00004V9.33337H10.0001V10.6667H8.66613L8.6668 12H7.33346L7.3328 10.6667H6.00013V9.33337H7.33346V8.00004H8.6668Z" fill="currentColor"/>
    </svg>
  )
}
