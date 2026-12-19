import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ProhibitedFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.1621 12.2191C14.1026 11.0699 14.6668 9.60078 14.6668 7.99992C14.6668 4.31802 11.682 1.33325 8.00016 1.33325C6.39932 1.33325 4.93026 1.8975 3.78101 2.83795L13.1621 12.2191ZM2.8382 3.78077C1.89774 4.93001 1.3335 6.39907 1.3335 7.99992C1.3335 11.6818 4.31826 14.6666 8.00016 14.6666C9.60103 14.6666 11.0701 14.1023 12.2193 13.1619L2.8382 3.78077Z" fill="currentColor"/>
    </svg>
  )
}
