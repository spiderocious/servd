import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DragMove2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 7.3335V3.88578L6.11454 5.10473L5.17174 4.16192L8.00016 1.3335L10.8286 4.16192L9.88576 5.10473L8.66683 3.88578V7.3335H12.1146L10.8956 6.11454L11.8384 5.17174L14.6668 8.00016L11.8384 10.8286L10.8956 9.88576L12.1146 8.66683H8.66683V12.1146L9.88576 10.8956L10.8286 11.8384L8.00016 14.6668L5.17174 11.8384L6.11454 10.8956L7.3335 12.1146V8.66683H3.88578L5.10473 9.88576L4.16192 10.8286L1.3335 8.00016L4.16192 5.17174L5.10473 6.11454L3.88578 7.3335H7.3335Z" fill="currentColor"/>
    </svg>
  )
}
