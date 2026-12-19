import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PerplexityFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.82324 1.33325L7.61993 4.83135V4.83055V1.34133H8.359V4.847L12.1727 1.33325V5.32161H13.7385V11.0745H12.1775V14.6259L8.359 11.271V14.6644H7.61993V11.3263L3.82754 14.6666V11.0745H2.26172V5.32161H3.82324V1.33325ZM7.0628 6.05165H3.00079V10.3444H3.82661V8.99032L7.0628 6.05165ZM4.56657 9.31425V13.0376L7.61993 10.3483V6.54089L4.56657 9.31425ZM8.38027 10.3127L11.4385 12.9995V11.0745H11.4345V9.31078L8.38027 6.5373V10.3127ZM12.1775 10.3444H12.9995V6.05165H8.96773L12.1775 8.95985V10.3444ZM11.4337 5.32161V3.01251L8.9274 5.32161H11.4337ZM7.06853 5.32161L4.56231 3.01251V5.32161H7.06853Z" fill="currentColor"/>
    </svg>
  )
}
