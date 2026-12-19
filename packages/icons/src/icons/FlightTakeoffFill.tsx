import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlightTakeoffFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6325 6.74108C14.7754 7.27455 14.4589 7.82288 13.9254 7.96581L3.48104 10.7643C3.18554 10.8435 2.87409 10.7115 2.72561 10.444L0.977051 7.29421L1.94298 7.03541L3.58817 8.66515L6.98504 7.75495L3.97802 3.03919L5.26592 2.69409L9.90017 6.97381L13.4078 6.03397C13.9412 5.89102 14.4896 6.20761 14.6325 6.74108ZM2.66659 12.6665H13.3332V13.9999H2.66659V12.6665Z" fill="currentColor"/>
    </svg>
  )
}
