import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Paragraph({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 4.00001V14H6.6665V10.6667C4.45736 10.6667 2.6665 8.8758 2.6665 6.66667C2.6665 4.45753 4.45736 2.66667 6.6665 2.66667H13.3332V4.00001H11.3332V14H9.99984V4.00001H7.99984ZM6.6665 4.00001C5.19374 4.00001 3.99984 5.19391 3.99984 6.66667C3.99984 8.1394 5.19374 9.33334 6.6665 9.33334V4.00001Z" fill="currentColor"/>
    </svg>
  )
}
