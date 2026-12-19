import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileScanLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33317 13.3334H12.6665V10H13.9998V13.9955C13.9998 14.3667 13.7034 14.6666 13.3377 14.6667H2.66194C2.29638 14.6666 1.99984 14.3704 1.99984 14.0052V10H3.33317V13.3334ZM15.3332 8.66671H0.666504V7.33337H15.3332V8.66671ZM13.9998 5.33337V6.00004H12.6665L9.33317 2.66671H3.33317V6.00004H1.99984V1.99483C1.99984 1.63722 2.29888 1.33347 2.6678 1.33337H9.9979L13.9998 5.33337Z" fill="currentColor"/>
    </svg>
  )
}
