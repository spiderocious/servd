import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VolumeVibrateLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.9262 2.10742L13.869 3.05024L12.2186 4.69968L13.869 6.35006L12.2186 7.99954L13.869 9.64987L12.2191 11.2998L13.869 12.9497L12.9262 13.8925L10.3335 11.2998L11.9834 9.64987L10.3335 8L11.9834 6.35006L10.3335 4.70015L12.9262 2.10742ZM8.5915 2.49232C8.64023 2.55187 8.66683 2.62645 8.66683 2.7034V13.2965C8.66683 13.4807 8.51756 13.6299 8.3335 13.6299C8.25656 13.6299 8.18196 13.6033 8.12243 13.5545L4.59283 10.6661L2.00016 10.6667C1.63198 10.6667 1.3335 10.3682 1.3335 10V5.99998C1.3335 5.63179 1.63198 5.33332 2.00016 5.33332L4.59283 5.33272L8.12243 2.44541C8.2649 2.32884 8.4749 2.34984 8.5915 2.49232ZM7.3335 4.81332L5.06884 6.66594L2.66683 6.66598V9.33334L5.06873 9.3326L7.3335 11.186V4.81332Z" fill="currentColor"/>
    </svg>
  )
}
