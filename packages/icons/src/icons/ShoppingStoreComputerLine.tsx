import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingStoreComputerLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.70665 1.86664L2.47998 4.31997V5.54664C2.47998 6.56284 3.30378 7.38664 4.31998 7.38664C5.33618 7.38664 6.15998 6.56284 6.15998 5.54664C6.15998 6.56284 6.98375 7.38664 7.99998 7.38664C9.01621 7.38664 9.83998 6.56284 9.83998 5.54664C9.83998 6.56284 10.6637 7.38664 11.68 7.38664C12.6962 7.38664 13.52 6.56284 13.52 5.54664V4.31997L12.2933 1.86664H3.70665Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M3.09326 9.22662V11.68H12.9066V9.22662" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M8 11.68V14.1333" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M4.93311 14.1333H11.0664" strokeWidth="1.28" stroke="currentColor"/>
    </svg>
  )
}
