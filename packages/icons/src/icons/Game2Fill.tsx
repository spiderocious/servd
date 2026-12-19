import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Game2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.6665 2.66665H5.99984V3.99998H9.99984V2.66665H11.3332V1.33331H12.6665V3.99998H11.3332V5.33331H12.6665V6.66665H15.3332V10.6666H13.9998V7.99998H13.3332V12H11.3332V13.3333H12.6665V14.6666H9.99984V12H5.99984V14.6666H3.33317V13.3333H4.6665V12H2.6665V7.99998H1.99984V10.6666H0.666504V6.66665H3.33317V5.33331H4.6665V3.99998H3.33317V1.33331H4.6665V2.66665ZM5.99984 7.33331V9.33331H7.33317V7.33331H5.99984ZM8.6665 7.33331V9.33331H9.99984V7.33331H8.6665Z" fill="currentColor"/>
    </svg>
  )
}
