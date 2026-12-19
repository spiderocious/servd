import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Prohibited2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.8382 12.2191C1.89774 11.0699 1.3335 9.60078 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C9.60103 1.33325 11.0701 1.8975 12.2193 2.83795L2.8382 12.2191ZM13.1621 3.78077C14.1026 4.93001 14.6668 6.39907 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C6.39932 14.6666 4.93026 14.1023 3.78101 13.1619L13.1621 3.78077Z" fill="currentColor"/>
    </svg>
  )
}
