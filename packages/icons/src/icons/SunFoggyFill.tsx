import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SunFoggyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.22744 9.33317C4.08004 8.9161 3.99984 8.46737 3.99984 7.99984C3.99984 5.7907 5.7907 3.99984 7.99984 3.99984C10.209 3.99984 11.9998 5.7907 11.9998 7.99984C11.9998 10.209 10.209 11.9998 7.99984 11.9998V9.33317H4.22744ZM3.99984 13.3332H9.99984V14.6665H3.99984V13.3332ZM0.666504 7.33317H2.6665V8.6665H0.666504V7.33317ZM1.33317 10.6665H6.6665V11.9998H1.33317V10.6665ZM7.33317 0.666504H8.6665V2.6665H7.33317V0.666504ZM2.34298 3.28579L3.28579 2.34298L4.7 3.7572L3.7572 4.7L2.34298 3.28579ZM11.2996 12.2425L12.2425 11.2996L13.6567 12.7139L12.7139 13.6567L11.2996 12.2425ZM12.7139 2.34298L13.6567 3.28579L12.2425 4.7L11.2996 3.7572L12.7139 2.34298ZM15.3332 7.33317V8.6665H13.3332V7.33317H15.3332Z" fill="currentColor"/>
    </svg>
  )
}
