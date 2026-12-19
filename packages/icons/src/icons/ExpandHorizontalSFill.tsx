import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandHorizontalSFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.96634 4.70003L1.6665 7.99985L4.96468 11.2981L4.96534 8.66652H11.0332L11.0332 11.2993L14.3332 7.99952L11.0334 4.69971L11.0333 7.33319H4.96568L4.96634 4.70003Z" fill="currentColor"/>
    </svg>
  )
}
