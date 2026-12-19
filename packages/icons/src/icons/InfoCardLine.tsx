import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InfoCardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.99984 4.00008H13.9998V12.0001H1.99984V4.00008ZM1.33317 2.66675C0.964984 2.66675 0.666504 2.96523 0.666504 3.33341V12.6667C0.666504 13.0349 0.964984 13.3334 1.33317 13.3334H14.6665C15.0347 13.3334 15.3332 13.0349 15.3332 12.6667V3.33341C15.3332 2.96523 15.0347 2.66675 14.6665 2.66675H1.33317ZM8.6665 6.00008H12.6665V7.33342H8.6665V6.00008ZM11.9998 8.66675H8.6665V10.0001H11.9998V8.66675ZM3.99984 8.66675H4.6665V10.6667H5.99984V7.33342H3.99984V8.66675ZM5.99984 5.33341H4.6665V6.66675H5.99984V5.33341Z" fill="currentColor"/>
    </svg>
  )
}
