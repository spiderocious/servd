import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Ticket2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0031 1.99979C14.3713 1.99979 14.6698 2.29827 14.6698 2.66645V6.33312C13.7493 6.33312 13.0031 7.07935 13.0031 7.99981C13.0031 8.92028 13.7493 9.66648 14.6698 9.66648V13.3331C14.6698 13.7013 14.3713 13.9998 14.0031 13.9998H2.00309C1.63491 13.9998 1.33643 13.7013 1.33643 13.3331V9.66648C2.2569 9.66648 3.00309 8.92028 3.00309 7.99981C3.00309 7.07935 2.2569 6.33312 1.33643 6.33312V2.66645C1.33643 2.29827 1.63491 1.99979 2.00309 1.99979H14.0031ZM10.6698 5.99979H5.33643V9.99981H10.6698V5.99979Z" fill="currentColor"/>
    </svg>
  )
}
