import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContrastDrop2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 2.06482L4.70017 5.36464C2.87772 7.18712 2.87772 10.1419 4.70017 11.9643C6.52261 13.7868 9.4774 13.7868 11.2998 11.9643C13.1223 10.1419 13.1223 7.18712 11.2998 5.36465L8 2.06482ZM8 0.179199L12.2427 4.42184C14.5858 6.76499 14.5858 10.564 12.2427 12.9071C9.89947 15.2503 6.10051 15.2503 3.75736 12.9071C1.41421 10.564 1.41421 6.76499 3.75736 4.42184L8 0.179199ZM4.66667 8.66445H11.3333C11.3333 10.5055 9.84093 11.9978 8 11.9978C6.15905 11.9978 4.66667 10.5055 4.66667 8.66445Z" fill="currentColor"/>
    </svg>
  )
}
