import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MouseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.42724 1.33337H8.57244C9.91504 1.33337 10.635 1.51903 11.2868 1.86764C11.9387 2.21625 12.4503 2.72783 12.7989 3.37968C13.1475 4.03153 13.3332 4.75151 13.3332 6.09411V9.90597C13.3332 11.2486 13.1475 11.9686 12.7989 12.6204C12.4503 13.2722 11.9387 13.7838 11.2868 14.1324C10.635 14.481 9.91504 14.6667 8.57244 14.6667H7.42724C6.08464 14.6667 5.36466 14.481 4.71281 14.1324C4.06096 13.7838 3.54938 13.2722 3.20077 12.6204C2.85216 11.9686 2.6665 11.2486 2.6665 9.90597V6.09411C2.6665 4.75151 2.85216 4.03153 3.20077 3.37968C3.54938 2.72783 4.06096 2.21625 4.71281 1.86764C5.36466 1.51903 6.08464 1.33337 7.42724 1.33337ZM7.33317 4.00004V7.33337H8.6665V4.00004H7.33317Z" fill="currentColor"/>
    </svg>
  )
}
