import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderVideoLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 12.6667V3.33333H6.39069L7.72403 4.66667H13.3335V12.6667H2.66683ZM14.0002 3.33333H8.2763L6.94296 2H2.00016C1.63198 2 1.3335 2.29848 1.3335 2.66667V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H14.0002C14.3684 14 14.6668 13.7015 14.6668 13.3333V4C14.6668 3.63181 14.3684 3.33333 14.0002 3.33333ZM10.0007 8.44467L6.7481 6.27623C6.7043 6.24703 6.65283 6.23145 6.60016 6.23145C6.4529 6.23145 6.3335 6.35083 6.3335 6.49811V10.8349C6.3335 10.8876 6.3491 10.9391 6.3783 10.9829C6.45996 11.1054 6.62556 11.1385 6.7481 11.0568L10.0007 8.8884C10.03 8.86887 10.0551 8.84373 10.0746 8.81447C10.1564 8.69193 10.1232 8.52633 10.0007 8.44467Z" fill="currentColor"/>
    </svg>
  )
}
