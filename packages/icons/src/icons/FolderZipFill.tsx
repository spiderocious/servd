import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderZipFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 3.33333C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296L8.2763 3.33333H10.6668V4.66667H12.0002V3.33333H14.0002ZM12.0002 8.66667H10.6668V10H9.3335V12H12.0002V8.66667ZM10.6668 7.33333H9.3335V8.66667H10.6668V7.33333ZM12.0002 6H10.6668V7.33333H12.0002V6ZM10.6668 4.66667H9.3335V6H10.6668V4.66667Z" fill="currentColor"/>
    </svg>
  )
}
