import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FullscreenExitLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 4.66667H14.6668V6H10.6668V2H12.0002V4.66667ZM5.3335 6H1.3335V4.66667H4.00016V2H5.3335V6ZM12.0002 11.3333V14H10.6668V10H14.6668V11.3333H12.0002ZM5.3335 10V14H4.00016V11.3333H1.3335V10H5.3335Z" fill="currentColor"/>
    </svg>
  )
}
