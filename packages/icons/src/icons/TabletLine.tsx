import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TabletLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.99984 2.66671V13.3334H11.9998V2.66671H3.99984ZM3.33317 1.33337H12.6665C13.0347 1.33337 13.3332 1.63185 13.3332 2.00004V14C13.3332 14.3682 13.0347 14.6667 12.6665 14.6667H3.33317C2.96498 14.6667 2.6665 14.3682 2.6665 14V2.00004C2.6665 1.63185 2.96498 1.33337 3.33317 1.33337ZM7.99984 11.3334C8.36804 11.3334 8.6665 11.6318 8.6665 12C8.6665 12.3682 8.36804 12.6667 7.99984 12.6667C7.63164 12.6667 7.33317 12.3682 7.33317 12C7.33317 11.6318 7.63164 11.3334 7.99984 11.3334Z" fill="currentColor"/>
    </svg>
  )
}
