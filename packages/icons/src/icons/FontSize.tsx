import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FontSize({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.49717 9.99999H3.16928L1.83594 13.3333H0.399902L4.66657 2.66666H5.9999L10.2666 13.3333H8.8305L7.49717 9.99999ZM6.96384 8.66666L5.33324 4.5901L3.70261 8.66666H6.96384ZM13.9999 8.35672V7.99999H15.3332V13.3333H13.9999V12.9766C13.6077 13.2035 13.1523 13.3333 12.6666 13.3333C11.1938 13.3333 9.9999 12.1394 9.9999 10.6667C9.9999 9.19392 11.1938 7.99999 12.6666 7.99999C13.1523 7.99999 13.6077 8.12986 13.9999 8.35672ZM12.6666 12C13.403 12 13.9999 11.4031 13.9999 10.6667C13.9999 9.93026 13.403 9.33332 12.6666 9.33332C11.9302 9.33332 11.3332 9.93026 11.3332 10.6667C11.3332 11.4031 11.9302 12 12.6666 12Z" fill="currentColor"/>
    </svg>
  )
}
