import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MixtralLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 2H5.46668V4.13336L7.60007 4.13342V6.26677L8.4 6.26679L8.40007 4.1334H10.5333V2H14V14H10.5333V9.7334L9.73333 9.73333V11.8666H6.26666V9.7334L5.46668 9.73333V14H2V2ZM3.33333 3.33333V12.6667H4.13335V8.39987L7.6 8.4002V10.5333H8.4V8.39987L11.8667 8.4002V12.6667H12.6667V3.33333H11.8667V5.46673H9.7334L9.73333 7.60013L6.26675 7.60007V5.46672L4.13335 5.46666V3.33333H3.33333Z" fill="currentColor"/>
    </svg>
  )
}
