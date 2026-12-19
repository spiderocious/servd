import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StethoscopeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33317 2V3.33333H3.99984V6C3.99984 7.47273 5.19374 8.66667 6.6665 8.66667C8.13924 8.66667 9.33317 7.47273 9.33317 6V3.33333H7.99984V2H9.99984C10.368 2 10.6665 2.29848 10.6665 2.66667V6C10.6665 7.9818 9.22524 9.627 7.3337 9.9446L7.33317 11C7.33317 12.2887 8.37784 13.3333 9.6665 13.3333C10.6647 13.3333 11.5165 12.7065 11.8498 11.825C11.152 11.5133 10.6665 10.8134 10.6665 10C10.6665 8.8954 11.5619 8 12.6665 8C13.7711 8 14.6665 8.8954 14.6665 10C14.6665 10.9141 14.0533 11.6849 13.2158 11.9236C12.8066 13.5013 11.3726 14.6667 9.6665 14.6667C7.64144 14.6667 5.99984 13.0251 5.99984 11L5.99996 9.94473C4.10809 9.6274 2.6665 7.98207 2.6665 6V2.66667C2.6665 2.29848 2.96498 2 3.33317 2H5.33317Z" fill="currentColor"/>
    </svg>
  )
}
