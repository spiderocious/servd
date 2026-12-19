import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VoiceRecognitionFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.9985 2V14H1.99854V2H13.9985ZM8.66517 4H7.33184V12H8.66517V4ZM5.99854 6H4.6652V10H5.99854V6ZM11.3318 6H9.9985V10H11.3318V6Z" fill="currentColor"/>
    </svg>
  )
}
