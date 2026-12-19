import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Rocket2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.66528 13.3366H10.3344C9.8953 14.3895 9.05277 15.232 7.99984 15.6711C6.9469 15.232 6.10436 14.3895 5.66528 13.3366ZM11.9998 9.87304L13.3332 11.3852V12.6699H2.6665V11.3852L3.99984 9.87304V6.00325C3.99984 3.68108 5.66945 1.70554 7.99984 0.973389C10.3302 1.70554 11.9998 3.68108 11.9998 6.00325V9.87304ZM7.99984 7.33658C8.73624 7.33658 9.33317 6.73964 9.33317 6.00325C9.33317 5.26687 8.73624 4.66992 7.99984 4.66992C7.26344 4.66992 6.6665 5.26687 6.6665 6.00325C6.6665 6.73964 7.26344 7.33658 7.99984 7.33658Z" fill="currentColor"/>
    </svg>
  )
}
