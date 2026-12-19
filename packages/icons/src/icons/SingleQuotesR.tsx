import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SingleQuotesR({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.61097 4.45261C10.2978 5.18172 10.6666 6.00001 10.6666 7.32647C10.6666 9.65941 9.0289 11.7509 6.64617 12.7845L6.05105 11.8661C8.27457 10.6631 8.7091 9.10261 8.88283 8.11867C8.52483 8.30381 8.05617 8.36887 7.59677 8.32634C6.39385 8.21481 5.4458 7.22727 5.4458 6.00001C5.4458 4.71134 6.49047 3.66667 7.7791 3.66667C8.4945 3.66667 9.17857 3.99364 9.61097 4.45261Z" fill="currentColor"/>
    </svg>
  )
}
