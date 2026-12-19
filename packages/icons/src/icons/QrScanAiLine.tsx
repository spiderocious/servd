import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QrScanAiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 12.6666H6V14H2V10.6666H3.33333V12.6666ZM14 14H10V12.6666H12.6667V10.6666H14V14ZM14 8.66663H2V7.33329H14V8.66663ZM12.3529 0.87952C12.4705 0.595666 12.8628 0.595657 12.9805 0.87952L13.1491 1.28707C13.437 1.98228 13.9743 2.53741 14.6497 2.83786L15.1276 3.05075C15.4015 3.17254 15.4015 3.57089 15.1276 3.69268L14.6217 3.91794C13.9633 4.21079 13.4356 4.74628 13.1426 5.41859L12.9779 5.79555C12.8575 6.07163 12.4757 6.07163 12.3555 5.79555L12.1907 5.41859C11.8977 4.74627 11.3701 4.21079 10.7116 3.91794L10.2051 3.69268C9.9316 3.57077 9.9316 3.17262 10.2051 3.05075L10.6836 2.83786C11.3589 2.53741 11.8963 1.98228 12.1843 1.28707L12.3529 0.87952ZM6 3.3333H3.33333V5.33331H2V1.99997H6V3.3333Z" fill="currentColor"/>
    </svg>
  )
}
