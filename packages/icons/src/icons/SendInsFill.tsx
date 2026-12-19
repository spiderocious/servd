import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SendInsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.0001 1.33391C13.3964 1.33367 13.7994 1.43373 14.1668 1.64575C15.2828 2.29009 15.6653 3.71724 15.021 4.83326L10.0209 13.4935C9.37656 14.6094 7.94936 14.9919 6.83336 14.3476C6.27598 14.0257 5.90121 13.5069 5.74679 12.9316L4.74743 9.20179L10.5938 5.8261C10.9126 5.64199 11.022 5.23409 10.838 4.91529C10.6538 4.59662 10.2459 4.48723 9.92716 4.67115L4.08076 8.04745L1.35026 5.31633C0.439115 4.40506 0.439355 2.92795 1.35026 2.01685C1.7717 1.59538 2.35605 1.33339 3.00002 1.33325L13.0001 1.33391Z" fill="currentColor"/>
    </svg>
  )
}
