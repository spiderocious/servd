import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Spam2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6242 1.66748L14.3342 5.37746V10.6242L10.6242 14.3342H5.37746L1.66748 10.6242V5.37746L5.37746 1.66748H10.6242ZM7.33363 10.0003V11.3336H8.66696V10.0003H7.33363ZM7.33363 4.66699V8.66696H8.66696V4.66699H7.33363Z" fill="currentColor"/>
    </svg>
  )
}
