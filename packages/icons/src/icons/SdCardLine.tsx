import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SdCardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.99984 5.21899V13.3334H11.9998V2.66671H6.55212L3.99984 5.21899ZM2.86176 4.47145L5.99984 1.33337H12.6665C13.0347 1.33337 13.3332 1.63185 13.3332 2.00004V14C13.3332 14.3682 13.0347 14.6667 12.6665 14.6667H3.33317C2.96498 14.6667 2.6665 14.3682 2.6665 14V4.94285C2.6665 4.76604 2.73674 4.59647 2.86176 4.47145ZM9.99984 3.33337H11.3332V6.00004H9.99984V3.33337ZM7.99984 3.33337H9.33317V6.00004H7.99984V3.33337ZM5.99984 4.00004H7.33317V6.00004H5.99984V4.00004Z" fill="currentColor"/>
    </svg>
  )
}
