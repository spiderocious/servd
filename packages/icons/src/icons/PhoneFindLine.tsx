import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PhoneFindLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 1.33337C12.3684 1.33337 12.6668 1.63185 12.6668 2.00004V7.33337H11.3335V2.66671H4.66683V13.3334H7.3335V14.6667H4.00016C3.63198 14.6667 3.3335 14.3682 3.3335 14V2.00004C3.3335 1.63185 3.63198 1.33337 4.00016 1.33337H12.0002ZM10.0002 8.00004C11.4729 8.00004 12.6668 9.19397 12.6668 10.6667C12.6668 11.1613 12.5322 11.6244 12.2975 12.0215L13.7714 13.4951L12.8286 14.438L11.3544 12.9644C10.9574 13.1988 10.4945 13.3334 10.0002 13.3334C8.52743 13.3334 7.3335 12.1394 7.3335 10.6667C7.3335 9.19397 8.52743 8.00004 10.0002 8.00004ZM10.0002 9.33337C9.26376 9.33337 8.66683 9.93031 8.66683 10.6667C8.66683 11.4031 9.26376 12 10.0002 12C10.7366 12 11.3335 11.4031 11.3335 10.6667C11.3335 9.93031 10.7366 9.33337 10.0002 9.33337Z" fill="currentColor"/>
    </svg>
  )
}
