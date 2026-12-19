import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Building2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.99984 12.6666V3.80023C1.99984 3.51989 2.17522 3.2695 2.43868 3.1737L8.8859 0.829242C9.0589 0.766328 9.25017 0.855581 9.3131 1.02859C9.32637 1.06511 9.33317 1.10366 9.33317 1.14251V4.44439L13.544 5.84799C13.8162 5.93873 13.9998 6.19349 13.9998 6.48045V12.6666H15.3332V13.9999H0.666504V12.6666H1.99984ZM3.33317 12.6666H7.99984V2.57021L3.33317 4.26718V12.6666ZM12.6665 12.6666V6.96099L9.33317 5.84984V12.6666H12.6665Z" fill="currentColor"/>
    </svg>
  )
}
