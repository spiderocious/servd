import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CommunityLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V8.32453C1.3335 8.13187 1.41684 7.9486 1.56204 7.822L4.00016 5.69623V2.66667C4.00016 2.29848 4.29864 2 4.66683 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14ZM6.00016 12.6667H8.00016V8.62773L5.3335 6.30268L2.66683 8.62773V12.6667H4.66683V10H6.00016V12.6667ZM9.3335 12.6667H13.3335V3.33333H5.3335V4.75153C5.48979 4.75153 5.64608 4.80625 5.77162 4.9157L9.10496 7.822C9.25016 7.9486 9.3335 8.13187 9.3335 8.32453V12.6667ZM10.6668 7.33333H12.0002V8.66667H10.6668V7.33333ZM10.6668 10H12.0002V11.3333H10.6668V10ZM10.6668 4.66667H12.0002V6H10.6668V4.66667ZM8.00016 4.66667H9.3335V6H8.00016V4.66667Z" fill="currentColor"/>
    </svg>
  )
}
