import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SortNumberDesc({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.00016 7.33333L6.00052 2H4.87552L3.3335 2.41319V3.96567L4.66683 3.60667V7.33333H6.00016ZM14.6668 5.33333L12.0002 2L9.3335 5.33333H11.3335V14H12.6668V5.33333H14.6668ZM5.3335 11C4.96531 11 4.66683 10.7015 4.66683 10.3333C4.66683 9.96513 4.96531 9.66667 5.3335 9.66667C5.70168 9.66667 6.00016 9.96513 6.00016 10.3333C6.00016 10.7015 5.70168 11 5.3335 11ZM7.04876 11.3624C7.22956 11.0617 7.3335 10.7097 7.3335 10.3333C7.3335 9.22873 6.43806 8.33333 5.3335 8.33333C4.22893 8.33333 3.3335 9.22873 3.3335 10.3333C3.3335 11.313 4.0379 12.1282 4.96787 12.3L3.98637 14H5.52597L7.04876 11.3624Z" fill="currentColor"/>
    </svg>
  )
}
