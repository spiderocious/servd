import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Anticlockwise2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.9428 3.99997L10.1617 5.21893L9.21893 6.16174L6.39053 3.33331L9.21893 0.504883L10.1617 1.44769L8.9428 2.66664H10.6667C12.5076 2.66664 14 4.15903 14 5.99997V8.66667H12.6667V5.99997C12.6667 4.89541 11.7713 3.99997 10.6667 3.99997H8.9428ZM10 7.33333V14C10 14.3681 9.70153 14.6667 9.33333 14.6667H2.66667C2.29848 14.6667 2 14.3681 2 14V7.33333C2 6.96513 2.29848 6.66664 2.66667 6.66664H9.33333C9.70153 6.66664 10 6.96513 10 7.33333ZM8.66667 8H3.33333V13.3333H8.66667V8Z" fill="currentColor"/>
    </svg>
  )
}
