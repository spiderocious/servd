import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Scales3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66567 1.33325L8.66527 2.18525L11.999 3.29719L14.4207 2.48998L14.8423 3.75489L12.8213 4.42859L14.8848 10.1032C14.1569 10.8613 13.1331 11.3333 11.999 11.3333C10.865 11.3333 9.8412 10.8613 9.11327 10.1032L11.1759 4.42859L8.66527 3.59125V12.6666H11.3323V13.9999H4.66569V12.6666H7.33193V3.59125L4.82128 4.42859L6.8848 10.1032C6.15685 10.8613 5.13305 11.3333 3.99903 11.3333C2.865 11.3333 1.84119 10.8613 1.11328 10.1032L3.17595 4.42859L1.15575 3.75489L1.57739 2.48998L3.99903 3.29719L7.33193 2.18525L7.33233 1.33325H8.66567ZM11.999 6.06837L11.0539 8.66659H12.9439L11.999 6.06837ZM3.99903 6.06837L3.05395 8.66659H4.94395L3.99903 6.06837Z" fill="currentColor"/>
    </svg>
  )
}
