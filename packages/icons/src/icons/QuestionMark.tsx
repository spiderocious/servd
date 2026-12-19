import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QuestionMark({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 12.6667C8.55227 12.6667 9 13.1144 9 13.6667C9 14.2189 8.55227 14.6667 8 14.6667C7.44773 14.6667 7 14.2189 7 13.6667C7 13.1144 7.44773 12.6667 8 12.6667ZM8 1.33333C10.2091 1.33333 12 3.12419 12 5.33333C12 6.77639 11.4983 7.52713 10.2173 8.61539C8.9324 9.70693 8.66667 10.1979 8.66667 11.3333H7.33333C7.33333 9.68399 7.858 8.87013 9.354 7.59926C10.3653 6.74013 10.6667 6.28915 10.6667 5.33333C10.6667 3.86057 9.47273 2.66666 8 2.66666C6.52724 2.66666 5.33333 3.86057 5.33333 5.33333V5.99999H4V5.33333C4 3.12419 5.79086 1.33333 8 1.33333Z" fill="currentColor"/>
    </svg>
  )
}
