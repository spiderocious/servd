import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GamepadFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3332 2.66663C13.5423 2.66663 15.3332 4.45749 15.3332 6.66663V9.33329C15.3332 11.5424 13.5423 13.3333 11.3332 13.3333H4.6665C2.45736 13.3333 0.666504 11.5424 0.666504 9.33329V6.66663C0.666504 4.45749 2.45736 2.66663 4.6665 2.66663H11.3332ZM6.6665 5.99996H5.33317V7.33329H3.99984V8.66663H5.3325L5.33317 9.99996H6.6665L6.66584 8.66663H7.99984V7.33329H6.6665V5.99996ZM11.9998 8.66663H10.6665V9.99996H11.9998V8.66663ZM10.6665 5.99996H9.33317V7.33329H10.6665V5.99996Z" fill="currentColor"/>
    </svg>
  )
}
