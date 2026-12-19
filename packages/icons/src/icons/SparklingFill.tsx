import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SparklingFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33317 2.9585C10.2306 2.9585 10.9582 2.23096 10.9582 1.3335H11.7082C11.7082 2.23096 12.4357 2.9585 13.3332 2.9585V3.7085C12.4357 3.7085 11.7082 4.43604 11.7082 5.3335H10.9582C10.9582 4.43604 10.2306 3.7085 9.33317 3.7085V2.9585ZM0.666504 7.3335C2.87564 7.3335 4.6665 5.54264 4.6665 3.3335H5.99984C5.99984 5.54264 7.7907 7.3335 9.99984 7.3335V8.66683C7.7907 8.66683 5.99984 10.4577 5.99984 12.6668H4.6665C4.6665 10.4577 2.87564 8.66683 0.666504 8.66683V7.3335ZM11.4998 9.3335C11.4998 10.5301 10.5298 11.5002 9.33317 11.5002V12.5002C10.5298 12.5002 11.4998 13.4702 11.4998 14.6668H12.4998C12.4998 13.4702 13.4699 12.5002 14.6665 12.5002V11.5002C13.4699 11.5002 12.4998 10.5301 12.4998 9.3335H11.4998Z" fill="currentColor"/>
    </svg>
  )
}
