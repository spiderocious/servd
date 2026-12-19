import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VoiceRecognitionLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33187 10V12.6667H5.99854V14H1.99854V10H3.33187ZM13.9985 10V14H9.9985V12.6667H12.6652V10H13.9985ZM8.66517 4V12H7.33184V4H8.66517ZM5.99854 6V10H4.6652V6H5.99854ZM11.3318 6V10H9.9985V6H11.3318ZM5.99854 2V3.33333H3.33187V6H1.99854V2H5.99854ZM13.9985 2V6H12.6652V3.33333H9.9985V2H13.9985Z" fill="currentColor"/>
    </svg>
  )
}
