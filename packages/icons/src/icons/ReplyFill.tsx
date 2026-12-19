import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ReplyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33317 13.3334L0.666504 8.00008L7.33317 2.66675V6.00008C11.015 6.00008 13.9998 8.98488 13.9998 12.6667C13.9998 12.8487 13.9926 13.0289 13.9782 13.2072C12.9735 11.3002 10.9718 10.0001 8.6665 10.0001H7.33317V13.3334Z" fill="currentColor"/>
    </svg>
  )
}
