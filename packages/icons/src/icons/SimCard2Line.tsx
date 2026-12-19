import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SimCard2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.99984 2.66671V13.3334H11.9998V5.21899L9.44757 2.66671H3.99984ZM3.33317 1.33337H9.99984L13.1379 4.47145C13.2629 4.59647 13.3332 4.76604 13.3332 4.94285V14C13.3332 14.3682 13.0347 14.6667 12.6665 14.6667H3.33317C2.96498 14.6667 2.6665 14.3682 2.6665 14V2.00004C2.6665 1.63185 2.96498 1.33337 3.33317 1.33337ZM8.6665 6.66671V12H7.33317V8.00004H5.33317V6.66671H8.6665ZM5.33317 8.66671H6.6665V10H5.33317V8.66671ZM9.33317 8.66671H10.6665V10H9.33317V8.66671ZM9.33317 6.66671H10.6665V8.00004H9.33317V6.66671ZM5.33317 10.6667H6.6665V12H5.33317V10.6667ZM9.33317 10.6667H10.6665V12H9.33317V10.6667Z" fill="currentColor"/>
    </svg>
  )
}
