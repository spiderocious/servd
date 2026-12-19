import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlashlightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.6665 6H13.9998L7.33317 16V10H2.6665L8.6665 0V6ZM7.33317 7.33333V4.81375L5.02142 8.66667H8.6665V11.5963L11.5085 7.33333H7.33317Z" fill="currentColor"/>
    </svg>
  )
}
