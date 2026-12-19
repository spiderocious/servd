import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NetworkOffFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.4043 13.4616L13.4616 14.4043L12.9785 13.9212C12.8853 13.9708 12.7796 14 12.6667 14H10C9.6318 14 9.33334 13.7015 9.33334 13.3333V10.6667C9.33334 10.5537 9.36187 10.4474 9.41147 10.3541L7.72394 8.66667H5.33334V10H6C6.36819 10 6.66667 10.2985 6.66667 10.6667V13.3333C6.66667 13.7015 6.36819 14 6 14H3.33334C2.96515 14 2.66667 13.7015 2.66667 13.3333V10.6667L2.66992 10.5983C2.70414 10.2622 2.98822 10 3.33334 10H4V8.66667H2V7.33334H6.39063L1.5957 2.53842L2.53842 1.5957L14.4043 13.4616ZM14 8.66667H12V9.17187L10.1615 7.33334H14V8.66667ZM9.33334 2C9.70154 2 10 2.29848 10 2.66667V5.33334C10 5.70152 9.70154 6 9.33334 6H8.82814L6 3.17188V2.66667C6 2.29848 6.29848 2 6.66667 2H9.33334Z" fill="currentColor"/>
    </svg>
  )
}
