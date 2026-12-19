import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HammerLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3332 1.33325C13.7014 1.33325 13.9998 1.63173 13.9998 1.99992V5.33325C13.9998 5.70144 13.7014 5.99992 13.3332 5.99992H9.99984V14.6666C9.99984 15.0348 9.70137 15.3333 9.33317 15.3333H6.6665C6.29832 15.3333 5.99984 15.0348 5.99984 14.6666V5.99992H2.33317C1.96498 5.99992 1.6665 5.70144 1.6665 5.33325V3.74527C1.6665 3.49276 1.80917 3.26192 2.03503 3.14899L5.6665 1.33325H13.3332ZM9.99984 2.66659H5.98126L2.99984 4.1573V4.66659H7.33317V13.9999H8.6665V4.66659H9.99984V2.66659ZM12.6665 2.66659H11.3332V4.66659H12.6665V2.66659Z" fill="currentColor"/>
    </svg>
  )
}
