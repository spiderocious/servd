import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FacebookCircleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00067 1.33337C4.31875 1.33337 1.33398 4.31814 1.33398 8.00004C1.33398 11.3276 3.77188 14.0856 6.959 14.5857V9.92711H5.26627V8.00004H6.959V6.53129C6.959 4.86046 7.95427 3.93754 9.47707 3.93754C10.2065 3.93754 10.9694 4.06775 10.9694 4.06775V5.70837H10.1287C9.3006 5.70837 9.04233 6.22227 9.04233 6.74951V8.00004H10.8913L10.5957 9.92711H9.04233V14.5857C12.2294 14.0856 14.6673 11.3276 14.6673 8.00004C14.6673 4.31814 11.6825 1.33337 8.00067 1.33337Z" fill="currentColor"/>
    </svg>
  )
}
