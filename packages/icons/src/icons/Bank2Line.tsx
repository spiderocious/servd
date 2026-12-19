import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Bank2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.8667 4.93337V6.16003H14.1334V4.93337L8.00003 1.8667L1.8667 4.93337Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M1.25342 14.1333H14.7468" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M3.70654 6.15991V14.1332" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M8 6.15991V14.1332" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M12.2935 6.15991V14.1332" strokeWidth="1.28" stroke="currentColor"/>
    </svg>
  )
}
