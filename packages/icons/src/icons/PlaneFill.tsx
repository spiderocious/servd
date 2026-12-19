import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlaneFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 5.96483L14.6667 9.33325V10.6666L9.33333 8.98238V12.5555L11.3333 13.6666V14.6666L8.33333 13.9999L5.33333 14.6666V13.6666L7.33333 12.5555V8.98238L2 10.6666V9.33325L7.33333 5.96483V2.33325C7.33333 1.78097 7.78107 1.33325 8.33333 1.33325C8.8856 1.33325 9.33333 1.78097 9.33333 2.33325V5.96483Z" fill="currentColor"/>
    </svg>
  )
}
