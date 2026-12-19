import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GitBranchFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.73672 10.1401C5.47671 10.4334 6 11.1556 6 12C6 13.1046 5.10457 14 4 14C2.89543 14 2 13.1046 2 12C2 11.1292 2.55654 10.3883 3.33333 10.1138V5.88619C2.55654 5.61164 2 4.87081 2 4C2 2.89543 2.89543 2 4 2C5.10457 2 6 2.89543 6 4C6 4.87081 5.44346 5.61164 4.66667 5.88619V7.99973C5.22377 7.58127 5.91626 7.33333 6.66667 7.33333H9.33333C10.2557 7.33333 11.0321 6.709 11.2633 5.85994C10.5233 5.56659 10 4.84441 10 4C10 2.89543 10.8954 2 12 2C13.1046 2 14 2.89543 14 4C14 4.8888 13.4202 5.64219 12.6183 5.90261C12.3481 7.47233 10.9802 8.66667 9.33333 8.66667H6.66667C5.74435 8.66667 4.96786 9.291 4.73672 10.1401Z" fill="currentColor"/>
    </svg>
  )
}
