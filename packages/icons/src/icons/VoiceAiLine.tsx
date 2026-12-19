import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VoiceAiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#voiceailine__clip0_6117_26969)">
      <path d="M13.8091 4.75207L13.6447 5.12919C13.5244 5.40528 13.1426 5.40528 13.0222 5.12919L12.8579 4.75207C12.5649 4.07965 12.0372 3.54427 11.3786 3.25139L10.8722 3.02615C10.5984 2.90435 10.5984 2.50587 10.8722 2.38408L11.3503 2.17143C12.0258 1.87101 12.563 1.31582 12.8509 0.620552L13.0197 0.213023C13.1374 -0.0710075 13.5296 -0.0710075 13.6472 0.213023L13.816 0.620552C14.104 1.31582 14.6412 1.87101 15.3167 2.17143L15.7948 2.38408C16.0686 2.50587 16.0686 2.90435 15.7948 3.02615L15.2884 3.25139C14.6298 3.54427 14.1021 4.07965 13.8091 4.75207ZM5.66683 4H4.3335V12H5.66683V4ZM2.66683 6.66667H1.3335V9.33333H2.66683V6.66667ZM8.66683 1.33333H7.3335V14.6667H8.66683V1.33333ZM11.6668 5.33333H10.3335V12H11.6668V5.33333ZM14.6668 6.66667H13.3335V9.33333H14.6668V6.66667Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="voiceailine__clip0_6117_26969">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
