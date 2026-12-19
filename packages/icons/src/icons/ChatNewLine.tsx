import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatNewLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#chatnewline__clip0_6117_22730)">
      <path d="M9.3335 2V3.33333H2.66683V12.2567L3.84204 11.3333H13.3335V6.66667H14.6668V12C14.6668 12.3682 14.3684 12.6667 14.0002 12.6667H4.3032L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H9.3335ZM12.6668 2V0H14.0002V2H16.0002V3.33333H14.0002V5.33333H12.6668V3.33333H10.6668V2H12.6668Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="chatnewline__clip0_6117_22730">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
