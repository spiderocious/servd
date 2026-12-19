import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MusicLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 9.0234V2H13.3333V3.33333H9.33333V11.3333C9.33333 12.8061 8.1394 14 6.66667 14C5.19391 14 4 12.8061 4 11.3333C4 9.8606 5.19391 8.66667 6.66667 8.66667C7.1524 8.66667 7.6078 8.79653 8 9.0234ZM6.66667 12.6667C7.40307 12.6667 8 12.0697 8 11.3333C8 10.5969 7.40307 10 6.66667 10C5.93029 10 5.33333 10.5969 5.33333 11.3333C5.33333 12.0697 5.93029 12.6667 6.66667 12.6667Z" fill="currentColor"/>
    </svg>
  )
}
