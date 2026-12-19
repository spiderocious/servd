import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderSharedFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 8.75067C14.0101 8.27827 13.2043 8 12.3335 8C10.1244 8 8.3335 9.79087 8.3335 12C8.3335 12.7286 8.5283 13.4117 8.86863 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V8.75067ZM12.0002 11.3333V9L15.3335 12L12.0002 15V12.6667H10.0002V11.3333H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
