import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RemoteControlLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3332 8.00004C11.7014 8.00004 11.9999 8.29851 11.9999 8.66671V14.6667H10.6666V9.33337H5.33327V14.6667H3.99994V8.66671C3.99994 8.29851 4.29841 8.00004 4.6666 8.00004H11.3332ZM7.9999 10.6667V12H6.66657V10.6667H7.9999ZM7.9999 4.00004C9.5659 4.00004 10.9216 4.89989 11.5784 6.21072L10.3856 6.80724C9.94784 5.93331 9.04397 5.33337 7.9999 5.33337C6.9559 5.33337 6.05206 5.93331 5.61426 6.80724L4.42148 6.21072C5.0782 4.89989 6.43398 4.00004 7.9999 4.00004ZM7.9999 1.33337C10.61 1.33337 12.8698 2.83331 13.9642 5.01824L12.7716 5.61499C11.896 3.86683 10.0882 2.66671 7.9999 2.66671C5.91172 2.66671 4.10381 3.86683 3.22831 5.61499L2.03564 5.01824C3.13011 2.83331 5.38986 1.33337 7.9999 1.33337Z" fill="currentColor"/>
    </svg>
  )
}
