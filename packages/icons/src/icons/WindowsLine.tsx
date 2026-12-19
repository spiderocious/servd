import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function WindowsLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0005 1.66675V14.3334L2.00049 13.0001V3.00008L14.0005 1.66675ZM12.6672 8.66608L8.0005 8.66675V12.3247L12.6672 12.8437V8.66608ZM3.33382 11.8067L6.66717 12.1767V8.66675L3.33382 8.66608V11.8067ZM12.6672 7.33275V3.15643L8.0005 3.67475V7.33342L12.6672 7.33275ZM6.66717 3.82275L3.33382 4.19347V7.33275L6.66717 7.33342V3.82275Z" fill="currentColor"/>
    </svg>
  )
}
