import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HeartLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00083 3.01902C9.56683 1.61333 11.9868 1.66 13.4952 3.17157C15.0037 4.68315 15.0555 7.09133 13.6526 8.662L8.00009 14.3233L2.34775 8.662C0.944862 7.09133 0.997302 4.67934 2.50507 3.17157C4.01454 1.6621 6.43029 1.61125 8.00083 3.01902ZM12.5515 4.1134C11.5521 3.11196 9.93856 3.07134 8.89149 4.01125L8.00143 4.81016L7.11089 4.01187C6.06081 3.07065 4.4502 3.11205 3.44788 4.11438C2.45471 5.10754 2.40486 6.6982 3.32011 7.7488L8.00009 12.4362L12.6802 7.7488C13.5958 6.6978 13.5462 5.11017 12.5515 4.1134Z" fill="currentColor"/>
    </svg>
  )
}
