import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MeteorLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 0.666504V8.6665C14 11.9802 11.3137 14.6665 8 14.6665C4.68629 14.6665 2 11.9802 2 8.6665C2 6.48026 3.16929 4.56712 4.91659 3.51835L9.33333 0.968504V2.81517L14 0.666504ZM12.6667 2.74784L8 4.89695V3.27717L5.73145 4.58709C4.31475 5.37709 3.40037 6.8447 3.33687 8.4837L3.33333 8.6665C3.33333 11.2438 5.42267 13.3332 8 13.3332C10.5237 13.3332 12.5794 11.33 12.6639 8.82697L12.6667 8.6665V2.74784ZM8 5.33317C9.84093 5.33317 11.3333 6.82557 11.3333 8.6665C11.3333 10.5074 9.84093 11.9998 8 11.9998C6.15905 11.9998 4.66667 10.5074 4.66667 8.6665C4.66667 6.82557 6.15905 5.33317 8 5.33317ZM8 6.6665C6.8954 6.6665 6 7.5619 6 8.6665C6 9.7711 6.8954 10.6665 8 10.6665C9.1046 10.6665 10 9.7711 10 8.6665C10 7.5619 9.1046 6.6665 8 6.6665Z" fill="currentColor"/>
    </svg>
  )
}
