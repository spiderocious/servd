import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Music2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3332 2V11.3333C13.3332 12.8061 12.1392 14 10.6665 14C9.19377 14 7.99984 12.8061 7.99984 11.3333C7.99984 9.8606 9.19377 8.66667 10.6665 8.66667C11.1522 8.66667 11.6076 8.79653 11.9998 9.0234V4H5.99984V11.3333C5.99984 12.8061 4.80593 14 3.33317 14C1.86041 14 0.666504 12.8061 0.666504 11.3333C0.666504 9.8606 1.86041 8.66667 3.33317 8.66667C3.81888 8.66667 4.27427 8.79653 4.6665 9.0234V2H13.3332Z" fill="currentColor"/>
    </svg>
  )
}
