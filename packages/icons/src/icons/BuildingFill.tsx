import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BuildingFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.9998 12.6667H15.3332V14H0.666504V12.6667H1.99984V2.66667C1.99984 2.29848 2.29832 2 2.6665 2H9.33317C9.70137 2 9.99984 2.29848 9.99984 2.66667V12.6667H11.3332V6H13.3332C13.7014 6 13.9998 6.29848 13.9998 6.66667V12.6667ZM4.6665 7.33333V8.66667H7.33317V7.33333H4.6665ZM4.6665 4.66667V6H7.33317V4.66667H4.6665Z" fill="currentColor"/>
    </svg>
  )
}
