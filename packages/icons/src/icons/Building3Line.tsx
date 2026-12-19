import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Building3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66667 6.74081V0.666748L14 4.66675V14.0001H2V4.66675L6.66667 6.74081ZM8 2.9128V8.79248L3.33333 6.71841V12.6667H12.6667V5.45826L8 2.9128Z" fill="currentColor"/>
    </svg>
  )
}
