import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DeviceRecoverFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6665 1.33337C13.0347 1.33337 13.3332 1.63185 13.3332 2.00004V14C13.3332 14.3682 13.0347 14.6667 12.6665 14.6667H3.33317C2.96498 14.6667 2.6665 14.3682 2.6665 14V2.00004C2.6665 1.63185 2.96498 1.33337 3.33317 1.33337H12.6665ZM7.99984 4.66671C6.15889 4.66671 4.6665 6.15909 4.6665 8.00004C4.6665 9.84097 6.15889 11.3334 7.99984 11.3334C8.21984 11.3334 8.43317 11.3134 8.63664 11.2726L7.99984 10C6.89524 10 5.99984 9.10464 5.99984 8.00004C5.99984 6.89544 6.89524 6.00004 7.99984 6.00004C9.06497 6.00004 9.99984 6.89291 9.99984 8.00004H8.33317L9.75197 10.8363C10.701 10.2488 11.3332 9.19824 11.3332 8.00004C11.3332 6.15909 9.84077 4.66671 7.99984 4.66671Z" fill="currentColor"/>
    </svg>
  )
}
