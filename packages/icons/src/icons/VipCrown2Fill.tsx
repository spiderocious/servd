import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VipCrown2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.87051 3.4667L4.67003 5.33304L7.46087 1.42586C7.67487 1.12626 8.09127 1.05686 8.39087 1.27086C8.45073 1.31362 8.50307 1.366 8.54587 1.42586L11.3367 5.33304L14.1362 3.4667C14.4426 3.26246 14.8565 3.34524 15.0607 3.6516C15.1485 3.78334 15.1866 3.94204 15.1681 4.09929L14.0727 13.4109C14.0331 13.7467 13.7486 13.9997 13.4105 13.9997H2.5962C2.25815 13.9997 1.9736 13.7467 1.9341 13.4109L0.838615 4.09929C0.795595 3.73362 1.05715 3.40232 1.42282 3.3593C1.58007 3.3408 1.73877 3.37887 1.87051 3.4667ZM8.0034 9.99972C8.73973 9.99972 9.33673 9.40279 9.33673 8.66639C9.33673 7.92999 8.73973 7.33306 8.0034 7.33306C7.267 7.33306 6.67007 7.92999 6.67007 8.66639C6.67007 9.40279 7.267 9.99972 8.0034 9.99972Z" fill="currentColor"/>
    </svg>
  )
}
