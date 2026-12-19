import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UsbFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 0.666626L10.0002 3.99996H8.66683V8.92063L10.6668 7.92129L10.6662 7.33329H10.0002V4.66663H12.6668V7.33329H11.9995L12.0002 8.74529L8.66683 10.412L8.66743 11.4473C9.4439 11.722 10.0002 12.4627 10.0002 13.3333C10.0002 14.4379 9.10476 15.3333 8.00016 15.3333C6.89556 15.3333 6.00016 14.4379 6.00016 13.3333C6.00016 12.542 6.45972 11.858 7.1265 11.5337L4.00016 9.33329L3.99944 7.82116C3.60131 7.59049 3.3335 7.15983 3.3335 6.66663C3.3335 5.93025 3.93045 5.33329 4.66683 5.33329C5.40321 5.33329 6.00016 5.93025 6.00016 6.66663C6.00016 7.16016 5.73205 7.59103 5.33354 7.82156L5.3335 8.66663L7.3335 10.0573V3.99996H6.00016L8.00016 0.666626Z" fill="currentColor"/>
    </svg>
  )
}
