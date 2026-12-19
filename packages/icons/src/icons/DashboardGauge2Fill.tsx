import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DashboardGauge2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.34315 4.34315C3.84344 2.84285 5.87827 2 8 2C10.1217 2 12.1565 2.84285 13.6569 4.34315C15.1571 5.84344 16 7.87827 16 10C16 11.0051 15.8109 11.9907 15.4523 12.9091L15.2867 13.3333H8.38693L11.2455 8.3308L10.0879 7.66927L6.85127 13.3333H0.71328L0.547673 12.9091C0.189136 11.9907 0 11.0051 0 10C0 7.87827 0.842853 5.84344 2.34315 4.34315Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/>
    </svg>
  )
}
