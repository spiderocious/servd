import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StarSLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00003 11.3332L4.08147 13.7266L5.14687 9.26024L1.65967 6.27306L6.23669 5.90612L8.00003 1.6665L9.76343 5.90612L14.3404 6.27306L10.8532 9.26024L11.9186 13.7266L8.00003 11.3332ZM8.00003 9.77077L9.87783 10.9178L9.36729 8.77744L11.0384 7.34597L8.84503 7.1701L8.00003 5.13845L7.15503 7.1701L4.96168 7.34597L6.63278 8.77744L6.12223 10.9178L8.00003 9.77077Z" fill="currentColor"/>
    </svg>
  )
}
