import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderShield2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 6H13.3335V4.66667H7.72403L6.39069 3.33333H2.66683V12.6667H7.63143C7.87276 13.1944 8.25256 13.6569 8.7411 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V6ZM8.66683 7.33333H14.6668V11.2993C14.6668 11.9598 14.3326 12.5765 13.7762 12.9429L11.6668 14.3319L9.55743 12.9429C9.00103 12.5765 8.66683 11.9598 8.66683 11.2993V7.33333ZM10.0002 11.2993C10.0002 11.5101 10.1079 11.7089 10.2907 11.8293L11.6668 12.7355L13.043 11.8293C13.2258 11.7089 13.3335 11.5101 13.3335 11.2993V8.66667H10.0002V11.2993Z" fill="currentColor"/>
    </svg>
  )
}
