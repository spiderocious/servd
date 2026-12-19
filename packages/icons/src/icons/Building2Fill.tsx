import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Building2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 12.6667H9.33317V4.00002L13.5958 5.82685C13.8409 5.93191 13.9998 6.17293 13.9998 6.43962V12.6667H15.3332V14H0.666504V12.6667H1.99984V3.7666C1.99984 3.50315 2.15499 3.26439 2.39574 3.15739L7.5311 0.875007C7.69937 0.800234 7.89637 0.876 7.9711 1.04423C7.99004 1.08685 7.99984 1.13297 7.99984 1.17961V12.6667Z" fill="currentColor"/>
    </svg>
  )
}
