import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VideoDownloadLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6665 2.66675C11.0347 2.66675 11.3332 2.96523 11.3332 3.33341V6.13341L14.8087 3.70055C14.9595 3.59498 15.1674 3.63166 15.2729 3.78248C15.3121 3.83851 15.3332 3.90524 15.3332 3.97363V12.0265C15.3332 12.2106 15.1839 12.3599 14.9998 12.3599C14.9314 12.3599 14.8647 12.3388 14.8087 12.2996L11.3332 9.86675V12.6667C11.3332 13.0349 11.0347 13.3334 10.6665 13.3334H1.33317C0.964984 13.3334 0.666504 13.0349 0.666504 12.6667V3.33341C0.666504 2.96523 0.964984 2.66675 1.33317 2.66675H10.6665ZM9.99984 4.00008H1.99984V12.0001H9.99984V4.00008ZM6.6665 5.33341V8.00008H8.6665L5.99984 10.6667L3.33317 8.00008H5.33317V5.33341H6.6665ZM13.9998 5.89429L11.3332 7.76075V8.23942L13.9998 10.1059V5.89429Z" fill="currentColor"/>
    </svg>
  )
}
