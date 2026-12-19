import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FundsBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66976 3.33521V12.6685H13.3364V3.33521H2.66976ZM2.00309 2.00188H14.0031C14.3713 2.00188 14.6698 2.30035 14.6698 2.66854V13.3352C14.6698 13.7034 14.3713 14.0019 14.0031 14.0019H2.00309C1.63491 14.0019 1.33643 13.7034 1.33643 13.3352V2.66854C1.33643 2.30035 1.63491 2.00188 2.00309 2.00188ZM9.86504 6.53047L8.66977 5.33521H12.0031V8.66854L10.8078 7.47327L8.23184 10.0493L6.81764 8.63507L4.93203 10.5207L3.98922 9.57787L6.81764 6.7494L8.23184 8.1636L9.86504 6.53047Z" fill="currentColor"/>
    </svg>
  )
}
