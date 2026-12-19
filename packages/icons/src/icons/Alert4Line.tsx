import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Alert4Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6242 1.66724L14.3342 5.37722V10.6239L10.6242 14.3339H5.37746L1.66748 10.6239V5.37722L5.37746 1.66724H10.6242ZM10.0719 3.00057H5.92974L3.00081 5.9295V10.0716L5.92974 13.0006H10.0719L13.0008 10.0716V5.9295L10.0719 3.00057ZM7.33363 10H8.66696V11.3334H7.33363V10ZM7.33363 4.66674H8.66696V8.66672H7.33363V4.66674Z" fill="currentColor"/>
    </svg>
  )
}
