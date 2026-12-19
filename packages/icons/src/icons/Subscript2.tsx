import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Subscript2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 4.00001V12.6667H6V4.00001H2V2.66667H11.3333V4.00001H7.33333ZM13.0338 11.0535C13.1361 10.9563 13.2 10.8189 13.2 10.6667C13.2 10.3721 12.9612 10.1333 12.6667 10.1333C12.3721 10.1333 12.1333 10.3721 12.1333 10.6667C12.1333 10.7175 12.1405 10.7667 12.1537 10.8132L11.3843 11.0331C11.3511 10.9167 11.3333 10.7937 11.3333 10.6667C11.3333 9.93027 11.9303 9.33334 12.6667 9.33334C13.4031 9.33334 14 9.93027 14 10.6667C14 11.0485 13.8395 11.3928 13.5823 11.6359L12.4961 12.6667H14V13.3333H11.3333V12.6667L13.0338 11.0535Z" fill="currentColor"/>
    </svg>
  )
}
