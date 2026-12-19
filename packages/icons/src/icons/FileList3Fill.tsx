import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileList3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6668 14.6667H3.3335C2.22893 14.6667 1.3335 13.7713 1.3335 12.6667V2.00004C1.3335 1.63185 1.63198 1.33337 2.00016 1.33337H11.3335C11.7017 1.33337 12.0002 1.63185 12.0002 2.00004V10H14.6668V12.6667C14.6668 13.7713 13.7714 14.6667 12.6668 14.6667ZM12.0002 11.3334V12.6667C12.0002 13.0349 12.2986 13.3334 12.6668 13.3334C13.035 13.3334 13.3335 13.0349 13.3335 12.6667V11.3334H12.0002ZM4.00016 4.66671V6.00004H9.3335V4.66671H4.00016ZM4.00016 7.33337V8.66671H9.3335V7.33337H4.00016ZM4.00016 10V11.3334H7.3335V10H4.00016Z" fill="currentColor"/>
    </svg>
  )
}
