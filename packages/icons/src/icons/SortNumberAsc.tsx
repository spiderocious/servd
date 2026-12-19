import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SortNumberAsc({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.00052 2L6.00016 7.33333H4.66683V3.60667L3.3335 3.96567V2.41319L4.87552 2H6.00052ZM12.6668 2V10.6667H14.6668L12.0002 14L9.3335 10.6667H11.3335V2H12.6668ZM7.3335 10.3333C7.3335 10.7097 7.22956 11.0617 7.04876 11.3624L5.52597 14H3.98637L4.96787 12.3C4.0379 12.1282 3.3335 11.313 3.3335 10.3333C3.3335 9.22873 4.22893 8.33333 5.3335 8.33333C6.43806 8.33333 7.3335 9.22873 7.3335 10.3333ZM5.3335 11C5.70168 11 6.00016 10.7015 6.00016 10.3333C6.00016 9.96513 5.70168 9.66667 5.3335 9.66667C4.96531 9.66667 4.66683 9.96513 4.66683 10.3333C4.66683 10.7015 4.96531 11 5.3335 11Z" fill="currentColor"/>
    </svg>
  )
}
