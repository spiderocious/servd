import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function KanbanView({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2C1.63198 2 1.3335 2.29848 1.3335 2.66667V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H14.0002C14.3684 14 14.6668 13.7015 14.6668 13.3333V2.66667C14.6668 2.29848 14.3684 2 14.0002 2H2.00016ZM2.66683 12.6667V3.33333H13.3335V12.6667H2.66683ZM6.00016 4.66667H4.66683V10H6.00016V4.66667ZM10.0002 4.66667H11.3335V8.66667H10.0002V4.66667ZM8.66683 4.66667H7.3335V11.3333H8.66683V4.66667Z" fill="currentColor"/>
    </svg>
  )
}
