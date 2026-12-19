import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailVolumeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 9.66667V15.6667L11.1115 14H9.3335V11.3333H11.1115L13.3335 9.66667ZM14.0002 2C14.3684 2 14.6668 2.29848 14.6668 2.66667L14.6674 9.68573C13.9597 9.052 13.0249 8.66667 12.0002 8.66667C9.79103 8.66667 8.00016 10.4575 8.00016 12.6667C8.00016 13.1343 8.08043 13.5833 8.22796 14.0005L2.00016 14C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002ZM14.0002 11.3333C14.7366 11.3333 15.3335 11.9303 15.3335 12.6667C15.3335 13.3696 14.7896 13.9455 14.0997 13.9963L14.0002 14V11.3333ZM3.76498 4.15847L2.90202 5.17487L8.0489 9.54473L13.1031 5.17077L12.2306 4.16256L8.04016 7.788L3.76498 4.15847Z" fill="currentColor"/>
    </svg>
  )
}
