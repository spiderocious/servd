import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RoadMapFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3 7.96639C12.49 6.77645 12.903 5.10364 12.5389 3.57856L14.2022 2.86572C14.3714 2.7932 14.5674 2.87158 14.6399 3.04079C14.6576 3.08229 14.6668 3.12696 14.6668 3.1721V12.6666L10.0002 14.6666L6.00016 12.6666L1.79814 14.4675C1.62892 14.54 1.43297 14.4616 1.36045 14.2924C1.34266 14.2509 1.3335 14.2062 1.3335 14.1611V4.66659L3.41944 3.77261C3.13365 5.24413 3.56061 6.82672 4.70033 7.96639L8.00016 11.2663L11.3 7.96639ZM10.3572 7.02359L8.00016 9.38065L5.64314 7.02359C4.34139 5.72186 4.34139 3.61131 5.64314 2.30957C6.9449 1.00781 9.05543 1.00781 10.3572 2.30957C11.659 3.61131 11.659 5.72186 10.3572 7.02359Z" fill="currentColor"/>
    </svg>
  )
}
