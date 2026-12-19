import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContactsBook3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 1.33337C2.29864 1.33337 2.00016 1.63185 2.00016 2.00004V3.33337H3.3335V4.66671H1.3335V6.00004H3.3335V7.33337H1.3335V8.66671H3.3335V10H1.3335V11.3334H3.3335V12.6667H2.00016V14C2.00016 14.3682 2.29864 14.6667 2.66683 14.6667H13.3335C13.7017 14.6667 14.0002 14.3682 14.0002 14V2.00004C14.0002 1.63185 13.7017 1.33337 13.3335 1.33337H2.66683ZM6.00016 10.6667C6.00016 9.56211 6.89556 8.66671 8.00016 8.66671C9.10476 8.66671 10.0002 9.56211 10.0002 10.6667H6.00016ZM8.00016 8.00004C7.26376 8.00004 6.66683 7.40311 6.66683 6.66671C6.66683 5.93033 7.26376 5.33337 8.00016 5.33337C8.73656 5.33337 9.3335 5.93033 9.3335 6.66671C9.3335 7.40311 8.73656 8.00004 8.00016 8.00004Z" fill="currentColor"/>
    </svg>
  )
}
