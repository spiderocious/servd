import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Alert2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.6665 1.66675L15.3332 8.00008L11.6665 14.3334H4.33317L0.666504 8.00008L4.33317 1.66675H11.6665ZM10.8978 3.00008H5.10191L2.20717 8.00008L5.10191 13.0001H10.8978L13.7925 8.00008L10.8978 3.00008ZM7.33317 10.0001H8.6665V11.3334H7.33317V10.0001ZM7.33317 4.66675H8.6665V8.66675H7.33317V4.66675Z" fill="currentColor"/>
    </svg>
  )
}
