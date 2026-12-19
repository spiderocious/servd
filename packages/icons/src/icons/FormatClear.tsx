import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FormatClear({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.4343 9.37693L7.73663 13.3333H6.38275L7.28329 8.226L2.34326 3.28595L3.28607 2.34314L13.657 12.7141L12.7142 13.6569L8.4343 9.37693ZM7.84863 5.02006L8.02849 3.99999H6.82856L5.49521 2.66666H13.3334V3.99999H9.38236L8.99956 6.17101L7.84863 5.02006Z" fill="currentColor"/>
    </svg>
  )
}
