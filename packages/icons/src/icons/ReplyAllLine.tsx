import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ReplyAllLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 3V6C13.0152 6 16 8.9848 16 12.6667C16 12.8485 15.9927 13.0285 15.9785 13.2067C15.0037 11.3576 13.0921 10.0793 10.8753 10.0035L10.6667 10H9.33327L9.33333 13L4 8L9.33333 3ZM5.33333 3V4.82467L1.94667 8L5.33267 11.174L5.33333 13L0 8L5.33333 3ZM8 6.07764L5.94949 8L7.99993 9.92227V8.66667L10.6894 8.66687L10.9209 8.671C11.7771 8.70027 12.6035 8.87767 13.3712 9.18227C12.3932 8.04993 10.9469 7.33333 9.33333 7.33333H8V6.07764Z" fill="currentColor"/>
    </svg>
  )
}
