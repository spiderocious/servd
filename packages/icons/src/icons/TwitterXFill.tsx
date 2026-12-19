import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TwitterXFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.7914 2.04175L8.4603 5.84958L5.58014 2.04175H1.40869L6.39291 8.55922L1.66902 13.9584H3.6918L7.3377 9.79248L10.524 13.9584H14.5922L9.3965 7.08955L13.813 2.04175H11.7914ZM11.082 12.7484L3.76941 3.18819H4.97147L12.2021 12.7484H11.082Z" fill="currentColor"/>
    </svg>
  )
}
