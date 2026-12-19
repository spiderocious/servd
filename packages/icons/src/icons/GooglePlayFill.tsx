import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GooglePlayFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.40632 1.20935L9.19517 8.00004L2.40705 14.791C2.27834 14.7366 2.16561 14.6414 2.0902 14.5112C2.03144 14.4096 2.00049 14.2944 2.00049 14.1771V1.82306C2.00049 1.54744 2.16776 1.31088 2.40632 1.20935ZM9.6665 8.47138L11.2012 10.006L3.90982 14.228L9.6665 8.47138ZM11.7992 6.33935L13.6706 7.42318C13.9892 7.60764 14.098 8.01551 13.9135 8.33411C13.8552 8.43491 13.7714 8.51871 13.6706 8.57704L11.7985 9.66071L10.1378 8.00004L11.7992 6.33935ZM3.90982 1.77202L11.2018 5.99335L9.6665 7.52871L3.90982 1.77202Z" fill="currentColor"/>
    </svg>
  )
}
