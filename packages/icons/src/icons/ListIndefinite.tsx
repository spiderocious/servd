import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ListIndefinite({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.6665 2.66667H13.9998V4.00001H8.6665V2.66667ZM8.6665 7.33334H13.9998V8.66667H8.6665V7.33334ZM8.6665 12H13.9998V13.3333H8.6665V12ZM4.33317 12.6667C3.59679 12.6667 2.99984 12.0697 2.99984 11.3333C2.99984 10.5969 3.59679 10 4.33317 10C5.06955 10 5.6665 10.5969 5.6665 11.3333C5.6665 12.0697 5.06955 12.6667 4.33317 12.6667ZM4.33317 14C5.80593 14 6.99984 12.8061 6.99984 11.3333C6.99984 9.8606 5.80593 8.66667 4.33317 8.66667C2.86041 8.66667 1.6665 9.8606 1.6665 11.3333C1.6665 12.8061 2.86041 14 4.33317 14ZM3.33317 4.00001V6H5.33317V4.00001H3.33317ZM1.99984 2.66667H6.6665V7.33334H1.99984V2.66667Z" fill="currentColor"/>
    </svg>
  )
}
