import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuUnfold2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.7304 2.60229L10.6663 5.66642L13.7304 8.73055L14.6732 7.78775L12.5519 5.66642L14.6732 3.5451L13.7304 2.60229ZM14 13.3331V11.9997H2V13.3331H14ZM8 8.66641V7.33308H2V8.66641H8ZM8 3.99975V2.66642H2V3.99975H8Z" fill="currentColor"/>
    </svg>
  )
}
