import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderLockFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333ZM10.0002 8.66667V8C10.0002 6.8954 9.10476 6 8.00016 6C6.89556 6 6.00016 6.8954 6.00016 8V8.66667H5.3335V11.3333H10.6668V8.66667H10.0002ZM8.66683 8.66667H7.3335V8C7.3335 7.6318 7.63196 7.33333 8.00016 7.33333C8.36836 7.33333 8.66683 7.6318 8.66683 8V8.66667Z" fill="currentColor"/>
    </svg>
  )
}
