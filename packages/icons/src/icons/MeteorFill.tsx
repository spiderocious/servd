import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MeteorFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 0.666504V8.6665C14 11.9802 11.3137 14.6665 8 14.6665C4.68629 14.6665 2 11.9802 2 8.6665C2 6.48026 3.16929 4.56712 4.91659 3.51835L9.33333 0.968504V2.81517L14 0.666504ZM8 5.33317C6.15905 5.33317 4.66667 6.82557 4.66667 8.6665C4.66667 10.5074 6.15905 11.9998 8 11.9998C9.84093 11.9998 11.3333 10.5074 11.3333 8.6665C11.3333 6.82557 9.84093 5.33317 8 5.33317Z" fill="currentColor"/>
    </svg>
  )
}
