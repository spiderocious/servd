import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StickyNoteAddLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.6665 0.666687V2.66669H0.666504V4.00002H2.6665V6.00002H3.99984V4.00002H5.99984V2.66669H3.99984V0.666687H2.6665ZM1.99984 13.3378V7.33335H3.33317V12.6667H8.6665V9.33335C8.6665 8.96669 8.9665 8.66669 9.33317 8.66669L12.6665 8.66602V3.33335H7.33317V2.00002H13.3376C13.7033 2.00002 13.9998 2.30386 13.9998 2.66833V10L9.99984 13.9974L2.66798 14C2.29897 14 1.99984 13.7034 1.99984 13.3378ZM12.1138 9.99935L9.99984 10V12.1127L12.1138 9.99935Z" fill="currentColor"/>
    </svg>
  )
}
