import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlutterLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.7321 7.12291H11.6178L7.84603 10.8946L11.6178 14.6654H9.7321L5.96088 10.8942L9.7321 7.12291ZM9.6031 1.3363H11.4887L3.94623 8.87878L3.00342 7.93598L9.6031 1.3363Z" fill="currentColor"/>
    </svg>
  )
}
