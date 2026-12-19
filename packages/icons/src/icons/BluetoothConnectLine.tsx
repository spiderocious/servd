import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BluetoothConnectLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.54103 8.00004L12.4364 10.8954L8.66523 14.6667H7.3319V10.2092L4.42256 13.1185L3.47975 12.1757L7.3319 8.32357V7.67651L3.47975 3.8244L4.42256 2.88159L7.3319 5.7909V1.33337H8.66523L12.4364 5.10461L9.54103 8.00004ZM8.66523 9.00984V12.7811L10.5508 10.8954L8.66523 9.00984ZM8.66523 6.99024L10.5508 5.10461L8.66523 3.21899V6.99024ZM13.0002 9.00004C12.4479 9.00004 12.0002 8.55231 12.0002 8.00004C12.0002 7.44777 12.4479 7.00004 13.0002 7.00004C13.5524 7.00004 14.0002 7.44777 14.0002 8.00004C14.0002 8.55231 13.5524 9.00004 13.0002 9.00004ZM4.3335 9.00004C3.78121 9.00004 3.3335 8.55231 3.3335 8.00004C3.3335 7.44777 3.78121 7.00004 4.3335 7.00004C4.88578 7.00004 5.3335 7.44777 5.3335 8.00004C5.3335 8.55231 4.88578 9.00004 4.3335 9.00004Z" fill="currentColor"/>
    </svg>
  )
}
