import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HomeOfficeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.4483 1.07449L13.8664 6.00008H11.8843L7.99984 2.46876L3.99984 6.10513V12.6668H7.33317V14.0001H3.33317C2.96498 14.0001 2.6665 13.7017 2.6665 13.3335V7.33348H0.666504L7.55137 1.07449C7.80564 0.843333 8.19404 0.843333 8.4483 1.07449ZM9.33317 7.33341H15.3332V12.0001H9.33317V7.33341ZM10.6665 8.66675V10.6667H13.9998V8.66675H10.6665ZM15.9998 14.0001H8.6665V12.6667H15.9998V14.0001Z" fill="currentColor"/>
    </svg>
  )
}
