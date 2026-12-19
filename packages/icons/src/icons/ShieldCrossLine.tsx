import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShieldCrossLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.52205 1.88407L8 0.666748L13.4779 1.88407C13.783 1.95185 14 2.22239 14 2.53486V9.19268C14 10.5301 13.3316 11.779 12.2188 12.5209L8 15.3334L3.7812 12.5209C2.66841 11.779 2 10.5301 2 9.19268V2.53486C2 2.22239 2.21702 1.95185 2.52205 1.88407ZM3.33333 3.06964V9.19268C3.33333 10.0843 3.77893 10.9169 4.5208 11.4115L8 13.7309L11.4792 11.4115C12.2211 10.9169 12.6667 10.0843 12.6667 9.19268V3.06964L8 2.03261L3.33333 3.06964ZM7.33333 6.66675V4.66675H8.66667V6.66675H10.6667V8.00008H8.66667V10.0001H7.33333V8.00008H5.33333V6.66675H7.33333Z" fill="currentColor"/>
    </svg>
  )
}
