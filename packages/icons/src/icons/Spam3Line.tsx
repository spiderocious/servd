import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Spam3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6242 1.66748L14.3342 5.37746V10.6242L10.6242 14.3342H5.37746L1.66748 10.6242V5.37746L5.37746 1.66748H10.6242ZM10.0719 3.00081H5.92974L3.00081 5.92974V10.0719L5.92974 13.0008H10.0719L13.0008 10.0719V5.92974L10.0719 3.00081ZM5.33365 7.33363H10.667V8.66696H5.33365V7.33363Z" fill="currentColor"/>
    </svg>
  )
}
