import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NetworkFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 2C9.70153 2 10 2.29848 10 2.66667V5.33333C10 5.70152 9.70153 6 9.33333 6H8.66667V7.33333H14V8.66667H12V10H12.6667C13.0349 10 13.3333 10.2985 13.3333 10.6667V13.3333C13.3333 13.7015 13.0349 14 12.6667 14H10C9.6318 14 9.33333 13.7015 9.33333 13.3333V10.6667C9.33333 10.2985 9.6318 10 10 10H10.6667V8.66667H5.33333V10H6C6.36819 10 6.66667 10.2985 6.66667 10.6667V13.3333C6.66667 13.7015 6.36819 14 6 14H3.33333C2.96515 14 2.66667 13.7015 2.66667 13.3333V10.6667L2.66992 10.5983C2.70414 10.2622 2.98821 10 3.33333 10H4V8.66667H2V7.33333H7.33333V6H6.66667C6.29848 6 6 5.70152 6 5.33333V2.66667C6 2.29848 6.29848 2 6.66667 2H9.33333Z" fill="currentColor"/>
    </svg>
  )
}
