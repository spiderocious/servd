import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PantoneFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66697 12.6149L1.7672 12.2513C1.42582 12.1134 1.26089 11.7249 1.39882 11.3835L2.66697 8.24473V12.6149ZM5.90674 14H4.66697C4.29878 14 4.0003 13.7015 4.0003 13.3333V9.2814L5.90674 14ZM4.01484 3.97847L10.1961 1.48109C10.5374 1.34317 10.926 1.5081 11.0639 1.84948L14.81 11.1213C14.9479 11.4627 14.783 11.8513 14.4416 11.9892L8.26036 14.4865C7.91903 14.6245 7.53043 14.4595 7.3925 14.1182L3.64646 4.84633C3.50853 4.50495 3.67347 4.1164 4.01484 3.97847ZM6.00031 6.00003C6.36849 6.00003 6.66697 5.70155 6.66697 5.33336C6.66697 4.96517 6.36849 4.66669 6.00031 4.66669C5.63211 4.66669 5.33364 4.96517 5.33364 5.33336C5.33364 5.70155 5.63211 6.00003 6.00031 6.00003Z" fill="currentColor"/>
    </svg>
  )
}
