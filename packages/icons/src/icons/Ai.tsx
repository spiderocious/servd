import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Ai({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.9336 14H9.4974L8.16407 10.6667H3.83594L2.50261 14H1.06641L5.33333 3.33332H6.66667L10.9336 14ZM14 8.00001V14H12.6667V8.00001H14ZM4.36914 9.33334H7.63087L6 5.2565L4.36914 9.33334ZM13.0195 1.54621C13.1372 1.26235 13.5295 1.26234 13.6471 1.54621L13.8157 1.95376C14.1037 2.64896 14.641 3.2041 15.3164 3.50454L15.7943 3.71743C16.0681 3.83922 16.0681 4.23757 15.7943 4.35936L15.2884 4.58462C14.63 4.87747 14.1023 5.41296 13.8093 6.08527L13.6445 6.46222C13.5242 6.73834 13.1424 6.73834 13.0221 6.46222L12.8574 6.08527C12.5644 5.41295 12.0367 4.87747 11.3783 4.58462L10.8717 4.35936C10.5983 4.23746 10.5983 3.8393 10.8717 3.71743L11.3503 3.50454C12.0256 3.2041 12.563 2.64896 12.8509 1.95376L13.0195 1.54621Z" fill="currentColor"/>
    </svg>
  )
}
