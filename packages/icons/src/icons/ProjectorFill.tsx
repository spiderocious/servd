import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ProjectorFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V6.66667H12.5828C12.2868 5.51651 11.2427 4.66667 10.0002 4.66667C8.75763 4.66667 7.71356 5.51651 7.4175 6.66667H1.3335V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM1.3335 8V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H14.0002C14.3684 14 14.6668 13.7015 14.6668 13.3333V8H12.5828C12.2868 9.15013 11.2427 10 10.0002 10C8.75763 10 7.71356 9.15013 7.4175 8H1.3335ZM10.0002 6C9.26376 6 8.66683 6.59695 8.66683 7.33333C8.66683 8.06973 9.26376 8.66667 10.0002 8.66667C10.7366 8.66667 11.3335 8.06973 11.3335 7.33333C11.3335 6.59695 10.7366 6 10.0002 6ZM4.00016 10H5.3335V11.3333H4.00016V10Z" fill="currentColor"/>
    </svg>
  )
}
