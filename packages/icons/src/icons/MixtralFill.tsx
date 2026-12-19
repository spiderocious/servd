import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MixtralFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 2H4.4V4.4L6.80007 4.40007V6.80007L9.2 6.80013V4.40007H11.5999V2H13.9999V13.9999H11.5999V9.20013L9.2 9.19987V11.5999H6.8V9.20013L4.4 9.19987V13.9999H2V2Z" fill="currentColor"/>
    </svg>
  )
}
