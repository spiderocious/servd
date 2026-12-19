import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NurseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00056 10C10.7203 10 12.9646 12.0358 13.2926 14.6667H2.7085C3.03655 12.0358 5.28082 10 8.00056 10ZM6.79183 11.5197C5.83608 11.8227 5.03108 12.4756 4.53484 13.3334H8.00056L6.79183 11.5197ZM9.20956 11.5198L8.00056 13.3334H11.4663C10.9701 12.4757 10.1652 11.8228 9.20956 11.5198ZM12.0006 1.33337V5.33337C12.0006 7.54251 10.2097 9.33337 8.00056 9.33337C5.79143 9.33337 4.00057 7.54251 4.00057 5.33337V1.33337H12.0006ZM5.3339 5.33337C5.3339 6.80611 6.52781 8.00004 8.00056 8.00004C9.47336 8.00004 10.6672 6.80611 10.6672 5.33337H5.3339ZM10.6672 2.66671H5.3339L5.33383 4.00004H10.6672L10.6672 2.66671Z" fill="currentColor"/>
    </svg>
  )
}
