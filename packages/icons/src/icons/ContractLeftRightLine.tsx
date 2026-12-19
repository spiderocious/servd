import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContractLeftRightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.5285 3.86182L8.39044 7.99992L12.5285 12.138L13.4713 11.1951L10.276 7.99992L13.4713 4.80462L12.5285 3.86182ZM3.47113 12.138L7.60917 7.99998L3.47113 3.86192L2.52832 4.80472L5.72359 7.99998L2.52832 11.1952L3.47113 12.138Z" fill="currentColor"/>
    </svg>
  )
}
