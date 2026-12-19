import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ProjectorLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM7.4175 8H2.66683V12.6667H13.3335V8H12.5828C12.2868 9.15013 11.2427 10 10.0002 10C8.75763 10 7.71356 9.15013 7.4175 8ZM7.4175 6.66667C7.71356 5.51651 8.75763 4.66667 10.0002 4.66667C11.2427 4.66667 12.2868 5.51651 12.5828 6.66667H13.3335V3.33333H2.66683V6.66667H7.4175ZM10.0002 8.66667C10.7366 8.66667 11.3335 8.06973 11.3335 7.33333C11.3335 6.59695 10.7366 6 10.0002 6C9.26376 6 8.66683 6.59695 8.66683 7.33333C8.66683 8.06973 9.26376 8.66667 10.0002 8.66667ZM4.00016 10H5.3335V11.3333H4.00016V10Z" fill="currentColor"/>
    </svg>
  )
}
