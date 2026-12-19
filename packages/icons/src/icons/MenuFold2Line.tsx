import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuFold2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.93548 2.60229L1.99268 3.5451L4.114 5.66642L1.99268 7.78775L2.93548 8.73055L5.99962 5.66642L2.93548 2.60229ZM13.9996 13.3331V11.9997H1.99962V13.3331H13.9996ZM13.9996 8.66641V7.33308H7.99964V8.66641H13.9996ZM13.9996 3.99975V2.66642H7.99964V3.99975H13.9996Z" fill="currentColor"/>
    </svg>
  )
}
