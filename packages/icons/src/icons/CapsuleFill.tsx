import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CapsuleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.1856 2.81452C14.7476 4.37661 14.7476 6.90929 13.1856 8.47136L11.7708 9.88509L8.4715 13.1854C6.90937 14.7475 4.37674 14.7475 2.81464 13.1854C1.25254 11.6233 1.25254 9.09069 2.81464 7.52856L7.5287 2.81452C9.09077 1.25242 11.6234 1.25242 13.1856 2.81452ZM9.8857 9.88556L6.11447 6.11435L3.75745 8.47136C2.71605 9.51276 2.71605 11.2012 3.75745 12.2426C4.79884 13.284 6.48728 13.284 7.5287 12.2426L9.8857 9.88556Z" fill="currentColor"/>
    </svg>
  )
}
