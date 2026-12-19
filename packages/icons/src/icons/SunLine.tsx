import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SunLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#sunline__clip0_6117_27854)">
      <path d="M7.99984 11.9998C5.7907 11.9998 3.99984 10.209 3.99984 7.99984C3.99984 5.7907 5.7907 3.99984 7.99984 3.99984C10.209 3.99984 11.9998 5.7907 11.9998 7.99984C11.9998 10.209 10.209 11.9998 7.99984 11.9998ZM7.99984 10.6665C9.47257 10.6665 10.6665 9.47257 10.6665 7.99984C10.6665 6.52708 9.47257 5.33317 7.99984 5.33317C6.52708 5.33317 5.33317 6.52708 5.33317 7.99984C5.33317 9.47257 6.52708 10.6665 7.99984 10.6665ZM7.33317 0.666504H8.6665V2.6665H7.33317V0.666504ZM7.33317 13.3332H8.6665V15.3332H7.33317V13.3332ZM2.34298 3.28579L3.28579 2.34298L4.7 3.7572L3.7572 4.7L2.34298 3.28579ZM11.2996 12.2425L12.2425 11.2996L13.6567 12.7139L12.7139 13.6567L11.2996 12.2425ZM12.7139 2.34298L13.6567 3.28579L12.2425 4.7L11.2996 3.7572L12.7139 2.34298ZM3.7572 11.2996L4.7 12.2425L3.28579 13.6567L2.34298 12.7139L3.7572 11.2996ZM15.3332 7.33317V8.6665H13.3332V7.33317H15.3332ZM2.6665 7.33317V8.6665H0.666504V7.33317H2.6665Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="sunline__clip0_6117_27854">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
