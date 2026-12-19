import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NavigationLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.30992 3.39742L5.6738 11.671L7.70093 7.61679L11.4587 6.11367L3.30992 3.39742ZM1.93296 1.53297L14.4701 5.71204C14.6448 5.77025 14.7392 5.95903 14.681 6.13367C14.65 6.22669 14.5796 6.30135 14.4885 6.33776L8.6668 8.66645L5.71667 14.5667C5.63434 14.7313 5.43412 14.7981 5.26946 14.7157C5.18588 14.6739 5.12368 14.599 5.09802 14.5092L1.50705 1.94078C1.45648 1.76377 1.55897 1.57927 1.73598 1.52869C1.80058 1.51024 1.86924 1.51173 1.93296 1.53297Z" fill="currentColor"/>
    </svg>
  )
}
