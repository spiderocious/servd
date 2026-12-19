import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShieldFlashFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.52205 1.88407L8 0.666748L13.4779 1.88407C13.783 1.95185 14 2.22239 14 2.53486V9.19268C14 10.5301 13.3316 11.779 12.2188 12.5209L8 15.3334L3.7812 12.5209C2.66841 11.779 2 10.5301 2 9.19268V2.53486C2 2.22239 2.21702 1.95185 2.52205 1.88407ZM8.66667 6.66675V3.33341L5.33333 8.00008H7.33333V11.3334L10.6667 6.66675H8.66667Z" fill="currentColor"/>
    </svg>
  )
}
