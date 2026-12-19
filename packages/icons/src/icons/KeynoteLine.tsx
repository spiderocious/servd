import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function KeynoteLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.95995 6.66665H13.0405L12.2405 2.66665H3.75995L2.95995 6.66665ZM8.6669 7.99998V13.3333H11.3336V14.6666H4.66687V13.3333H7.33357V7.99998H1.99475C1.62957 7.99998 1.39083 7.71351 1.46381 7.34865L2.5366 1.98468C2.60855 1.62494 2.9633 1.33331 3.33413 1.33331H12.6663C13.0348 1.33331 13.3908 1.61977 13.4638 1.98468L14.5366 7.34865C14.6086 7.70838 14.3634 7.99998 14.0057 7.99998H8.6669Z" fill="currentColor"/>
    </svg>
  )
}
