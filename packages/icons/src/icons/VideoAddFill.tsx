import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VideoAddFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6665 2.66675C11.0347 2.66675 11.3332 2.96523 11.3332 3.33341V6.13341L14.8087 3.70055C14.9595 3.59498 15.1674 3.63166 15.2729 3.78248C15.3121 3.83851 15.3332 3.90524 15.3332 3.97363V12.0265C15.3332 12.2106 15.1839 12.3599 14.9998 12.3599C14.9314 12.3599 14.8647 12.3388 14.8087 12.2996L11.3332 9.86675V12.6667C11.3332 13.0349 11.0347 13.3334 10.6665 13.3334H1.33317C0.964984 13.3334 0.666504 13.0349 0.666504 12.6667V3.33341C0.666504 2.96523 0.964984 2.66675 1.33317 2.66675H10.6665ZM5.33317 5.33341V7.33342H3.33317V8.66675H5.3325L5.33317 10.6667H6.6665L6.66584 8.66675H8.6665V7.33342H6.6665V5.33341H5.33317Z" fill="currentColor"/>
    </svg>
  )
}
