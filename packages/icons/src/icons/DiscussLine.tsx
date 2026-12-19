import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DiscussLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33317 14.9999L7.4665 12.6666H3.99984C3.63165 12.6666 3.33317 12.3681 3.33317 11.9999V4.73496C3.33317 4.36677 3.63165 4.06829 3.99984 4.06829H14.6665C15.0347 4.06829 15.3332 4.36677 15.3332 4.73496V11.9999C15.3332 12.3681 15.0347 12.6666 14.6665 12.6666H11.1998L9.33317 14.9999ZM10.559 11.3333H13.9998V5.40163H4.6665V11.3333H7.4665H8.10737L9.33317 12.8655L10.559 11.3333ZM1.33317 1.33325H12.6665V2.66659H1.99984V9.99992H0.666504V1.99992C0.666504 1.63173 0.964984 1.33325 1.33317 1.33325Z" fill="currentColor"/>
    </svg>
  )
}
