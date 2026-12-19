import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowDownLongLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66657 1.3331L7.3333 1.33301V12.1143L4.70013 9.48114L3.75732 10.4239L7.99997 14.6666L12.2426 10.4239L11.2998 9.48114L8.66664 12.1143L8.66657 1.3331Z" fill="currentColor"/>
    </svg>
  )
}
