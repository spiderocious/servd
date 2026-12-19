import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Map2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 3.33325L6.00016 1.33325L10.0002 3.33325L14.2022 1.53239C14.3714 1.45987 14.5674 1.53825 14.6399 1.70746C14.6576 1.74895 14.6668 1.79363 14.6668 1.83877V12.6666L10.0002 14.6666L6.00016 12.6666L1.79814 14.4675C1.62892 14.54 1.43297 14.4616 1.36045 14.2924C1.34266 14.2509 1.3335 14.2062 1.3335 14.1611V3.33325ZM10.6668 12.9303L13.3335 11.7874V3.35531L10.6668 4.49816V12.9303ZM9.3335 12.8425V4.49063L6.66683 3.1573V11.5092L9.3335 12.8425ZM5.3335 11.5017V3.06959L2.66683 4.21245V12.6445L5.3335 11.5017Z" fill="currentColor"/>
    </svg>
  )
}
