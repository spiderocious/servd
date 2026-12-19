import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EdgeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33834 9.33417C5.33534 9.38917 5.33382 9.44444 5.33382 9.50004C5.33382 11.088 6.50225 12.6667 8.66717 12.6667C10.2491 12.6667 11.6855 12.23 12.6672 11.631V13.8648C11.4747 14.3758 10.0755 14.6667 8.66717 14.6667C4.99915 14.6667 3.33382 12.3535 3.33382 9.50004C3.33382 7.34584 4.69468 5.49961 6.62901 4.72406C5.69315 5.77542 5.33382 6.89424 5.33382 7.33017L12.0005 7.33337C12.0005 5.06259 10.3017 3.33337 8.0005 3.33337C4.66716 3.33337 2.66629 5.99184 2.00049 7.33264C2.19359 4.15831 4.67325 1.33337 8.0005 1.33337C11.4672 1.33337 14.0005 4.01967 14.0005 7.33337V9.33337H5.33382L5.33834 9.33417Z" fill="currentColor"/>
    </svg>
  )
}
