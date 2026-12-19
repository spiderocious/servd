import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SkipForwardMiniLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.0211 8L5.99984 6.57323V9.4268L8.0211 8ZM4.99984 11.69C4.81574 11.69 4.6665 11.5408 4.6665 11.3567V4.64331C4.6665 4.57447 4.68782 4.50732 4.72752 4.45108C4.83368 4.30068 5.04166 4.26482 5.19206 4.37099L9.94737 7.72767C9.97844 7.7496 10.0056 7.77667 10.0275 7.8078C10.1336 7.9582 10.0978 8.16613 9.94737 8.27233L5.19206 11.629C5.13582 11.6687 5.06868 11.69 4.99984 11.69ZM10.6665 4.66667C10.6665 4.29848 10.965 4 11.3332 4C11.7014 4 11.9998 4.29848 11.9998 4.66667V11.3333C11.9998 11.7015 11.7014 12 11.3332 12C10.965 12 10.6665 11.7015 10.6665 11.3333V4.66667Z" fill="currentColor"/>
    </svg>
  )
}
