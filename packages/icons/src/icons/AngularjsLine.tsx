import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AngularjsLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.6825 11.1005L12.0086 10.9197L12.7545 4.44631L8.00029 2.74912L3.24611 4.44631L3.99203 10.9197L4.30793 11.0948L8.00029 2.80671L11.6825 11.1005ZM10.9499 11.5067H10.4177L9.63856 9.56004H6.34873L5.56957 11.5067H5.05071L8.00029 13.1421L10.9499 11.5067ZM8.00029 1.33337L14.2003 3.54671L13.2546 11.7534L8.00029 14.6667L2.74594 11.7534L1.80029 3.54671L8.00029 1.33337ZM9.13243 8.36004L8.00029 5.63337L6.86816 8.36004H9.13243Z" fill="currentColor"/>
    </svg>
  )
}
